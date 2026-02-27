"use client";
import { AuthProvider, useAuth } from "@/lib/auth";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
    LayoutDashboard,
    FolderKanban,
    Award,
    UserCircle,
    Mail,
    Zap,
    LogOut,
    Menu,
    X,
    ChevronRight,
} from "lucide-react";
import Link from "next/link";

const sidebarLinks = [
    { href: "/admin", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
    { href: "/admin/projects", label: "Projetos", icon: <FolderKanban size={18} /> },
    { href: "/admin/certificates", label: "Certificados", icon: <Award size={18} /> },
    { href: "/admin/skills", label: "Habilidades", icon: <Zap size={18} /> },
    { href: "/admin/messages", label: "Mensagens", icon: <Mail size={18} /> },
    { href: "/admin/profile", label: "Perfil", icon: <UserCircle size={18} /> },
];

function AdminShell({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        if (!isAuthenticated && pathname !== "/admin/login") {
            router.push("/admin/login");
        }
    }, [isAuthenticated, pathname, router]);

    // Login page renders without shell
    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <div className="text-text-muted text-sm">Redirecionando...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg-primary flex">
            {/* Sidebar Overlay (Mobile) */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed md:static z-50 top-0 left-0 h-full w-64 bg-bg-secondary border-r border-border flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
                    }`}
            >
                {/* Logo */}
                <div className="p-5 border-b border-border flex items-center justify-between">
                    <Link href="/admin" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
                            <span className="text-accent font-display font-bold text-xs">JV</span>
                        </div>
                        <div>
                            <p className="font-display font-semibold text-sm text-text-primary">Admin</p>
                            <p className="text-[10px] text-text-muted font-mono">Portfolio CMS</p>
                        </div>
                    </Link>
                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="md:hidden text-text-muted hover:text-text-primary"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 p-3 space-y-1">
                    {sidebarLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setSidebarOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 group ${isActive
                                    ? "bg-accent/10 text-accent border border-accent/20"
                                    : "text-text-secondary hover:text-text-primary hover:bg-white/[0.03] border border-transparent"
                                    }`}
                            >
                                <span className={isActive ? "text-accent" : "text-text-muted group-hover:text-text-secondary"}>
                                    {link.icon}
                                </span>
                                {link.label}
                                {isActive && <ChevronRight size={14} className="ml-auto text-accent/50" />}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom */}
                <div className="p-3 border-t border-border">
                    <a
                        href="/"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-text-muted hover:text-text-secondary hover:bg-white/[0.03] transition-all mb-1"
                    >
                        🌐 Ver Site
                    </a>
                    <button
                        onClick={() => { logout(); router.push("/admin/login"); }}
                        className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/5 transition-all"
                    >
                        <LogOut size={16} />
                        Sair
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Top Bar */}
                <header className="h-14 border-b border-border flex items-center px-4 md:px-6 gap-3 bg-bg-secondary/50">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="md:hidden text-text-muted hover:text-text-primary p-1"
                    >
                        <Menu size={20} />
                    </button>
                    <div className="flex items-center gap-2 text-xs text-text-muted font-mono">
                        <span>admin</span>
                        <ChevronRight size={12} />
                        <span className="text-text-secondary">
                            {sidebarLinks.find((l) => l.href === pathname)?.label || "Página"}
                        </span>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <AdminShell>{children}</AdminShell>
        </AuthProvider>
    );
}
