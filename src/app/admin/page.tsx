"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { FolderKanban, Award, UserCircle, ArrowUpRight, Activity, Loader2 } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    const [counts, setCounts] = useState({ projects: 0, certificates: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCounts = async () => {
            const [{ count: pCount }, { count: cCount }] = await Promise.all([
                supabase.from("projects").select("*", { count: "exact", head: true }),
                supabase.from("certificates").select("*", { count: "exact", head: true }),
            ]);
            setCounts({ projects: pCount || 0, certificates: cCount || 0 });
            setLoading(false);
        };
        fetchCounts();
    }, []);

    const stats = [
        { label: "Projetos", value: loading ? "..." : counts.projects.toString(), icon: <FolderKanban size={20} />, href: "/admin/projects", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
        { label: "Certificados", value: loading ? "..." : counts.certificates.toString(), icon: <Award size={20} />, href: "/admin/certificates", color: "bg-purple-500/10 text-purple-400 border-purple-500/20" },
        { label: "Perfil", value: "Ativo", icon: <UserCircle size={20} />, href: "/admin/profile", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="font-display font-bold text-2xl md:text-3xl text-text-primary">Dashboard</h1>
                <p className="text-text-muted text-sm mt-1">Bem-vindo ao painel administrativo do seu portfólio.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stats.map((stat) => (
                    <Link key={stat.label} href={stat.href} className="group p-5 rounded-xl bg-bg-card border border-border hover:border-accent/20 transition-all duration-300 hover:translate-y-[-2px]">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-2.5 rounded-xl border ${stat.color}`}>{stat.icon}</div>
                            <ArrowUpRight size={16} className="text-text-muted/30 group-hover:text-accent transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                        <p className="text-2xl font-display font-bold text-text-primary mb-1">{stat.value}</p>
                        <p className="text-text-muted text-xs">{stat.label}</p>
                    </Link>
                ))}
            </div>

            <div className="p-6 rounded-xl bg-bg-card border border-border">
                <h2 className="font-display font-semibold text-lg text-text-primary mb-4 flex items-center gap-2">
                    <Activity size={18} className="text-accent" /> Ações Rápidas
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                        { href: "/admin/projects", icon: <FolderKanban size={16} />, title: "Adicionar Projeto", desc: "Registrar novo projeto no portfólio" },
                        { href: "/admin/certificates", icon: <Award size={16} />, title: "Adicionar Certificado", desc: "Novo certificado ou formação" },
                        { href: "/admin/profile", icon: <UserCircle size={16} />, title: "Editar Perfil", desc: "Atualizar sobre mim e currículo" },
                    ].map((action) => (
                        <Link key={action.href} href={action.href} className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-accent/20 hover:bg-white/[0.02] transition-all duration-300">
                            <div className="p-2 rounded-lg bg-accent/10 text-accent">{action.icon}</div>
                            <div>
                                <p className="text-sm text-text-primary font-medium">{action.title}</p>
                                <p className="text-[11px] text-text-muted">{action.desc}</p>
                            </div>
                        </Link>
                    ))}
                    <a href="/" target="_blank" className="flex items-center gap-3 p-4 rounded-xl border border-border hover:border-accent/20 hover:bg-white/[0.02] transition-all duration-300">
                        <div className="p-2 rounded-lg bg-accent/10 text-accent"><ArrowUpRight size={16} /></div>
                        <div>
                            <p className="text-sm text-text-primary font-medium">Ver Site</p>
                            <p className="text-[11px] text-text-muted">Abrir portfólio em nova aba</p>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
}
