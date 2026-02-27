"use client";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function AdminLogin() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const success = await login(email, password);
        if (success) {
            router.push("/admin");
        } else {
            setError("Credenciais inválidas. Tente novamente.");
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-bg-primary bg-grid flex items-center justify-center px-4">
            {/* Gradient Orbs */}
            <div className="absolute top-1/3 -left-20 w-72 h-72 bg-accent/5 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/3 -right-20 w-60 h-60 bg-accent/8 rounded-full blur-[80px]" />

            <div className="relative w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-4">
                        <span className="text-accent font-display font-bold text-xl">JV</span>
                    </div>
                    <h1 className="font-display font-bold text-2xl text-text-primary">
                        Admin Panel
                    </h1>
                    <p className="text-text-muted text-sm mt-1">
                        Acesse o painel de gerenciamento
                    </p>
                </div>

                {/* Login Form */}
                <div className="p-8 rounded-2xl glass-strong border border-border">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                                <AlertCircle size={14} />
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-text-secondary text-xs font-medium mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@portfolio.com"
                                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-bg-primary border border-border text-text-primary text-sm placeholder:text-text-muted/50 transition-all duration-300"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-text-secondary text-xs font-medium mb-2">
                                Senha
                            </label>
                            <div className="relative">
                                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                                <input
                                    type={showPass ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-12 py-3 rounded-lg bg-bg-primary border border-border text-text-primary text-sm placeholder:text-text-muted/50 transition-all duration-300"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
                                >
                                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 px-6 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,126,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Entrando..." : "Entrar"}
                        </button>
                    </form>

                    <div className="mt-5 pt-5 border-t border-border/50 text-center">
                        <p className="text-text-muted text-[11px] font-mono">
                            Credenciais padrão: admin@portfolio.com / admin123
                        </p>
                    </div>
                </div>

                <div className="text-center mt-6">
                    <a href="/" className="text-text-muted text-xs hover:text-accent transition-colors">
                        ← Voltar ao site
                    </a>
                </div>
            </div>
        </div>
    );
}
