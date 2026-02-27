"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useProfile } from "@/lib/useProfile";
import { Send, Github, Linkedin, Mail, MapPin, CheckCircle, ArrowUpRight, Loader2 } from "lucide-react";

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const { profile } = useProfile();
    const [submitted, setSubmitted] = useState(false);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);
        setError("");
        try {
            const { error: dbError } = await supabase.from("messages").insert([{
                name: formData.name, email: formData.email, message: formData.message,
            }]);
            if (dbError) throw dbError;
            setSubmitted(true);
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setSubmitted(false), 5000);
        } catch (err: any) {
            setError("Erro ao enviar. Tente novamente ou entre em contato por email.");
        } finally {
            setSending(false);
        }
    };

    const socials = [
        ...(profile.github_url ? [{ icon: <Github size={20} />, label: "GitHub", href: profile.github_url, user: profile.github_url.replace("https://github.com/", "@"), color: "from-zinc-500/15 to-zinc-600/5" }] : []),
        ...(profile.linkedin_url ? [{ icon: <Linkedin size={20} />, label: "LinkedIn", href: profile.linkedin_url, user: profile.linkedin_url.replace("https://linkedin.com", "").replace("https://www.linkedin.com", ""), color: "from-blue-500/15 to-blue-600/5" }] : []),
        ...(profile.email ? [{ icon: <Mail size={20} />, label: "Email", href: `mailto:${profile.email}`, user: profile.email, color: "from-emerald-500/15 to-emerald-600/5" }] : []),
        ...(profile.location ? [{ icon: <MapPin size={20} />, label: "Localização", href: "#", user: profile.location, color: "from-purple-500/15 to-purple-600/5" }] : []),
    ];

    return (
        <section id="contact" className="py-32 md:py-40 relative">
            <div className="section-divider absolute top-0 left-0 right-0" />
            <div className="absolute inset-0 bg-dots-premium opacity-15" />

            <div ref={ref} className="relative max-w-6xl mx-auto px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20 text-center"
                >
                    <span className="font-mono text-accent text-[11px] tracking-[0.3em] uppercase mb-4 block">// Contato</span>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight">
                        Vamos conversar<span className="text-accent">?</span>
                    </h2>
                    <p className="text-text-secondary mt-5 max-w-lg mx-auto text-sm md:text-base leading-relaxed font-light">
                        Tem um projeto em mente ou quer bater um papo sobre tecnologia? Me envie uma mensagem!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-5 gap-8 lg:gap-14">
                    {/* Social Links */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="md:col-span-2 space-y-4"
                    >
                        {socials.map((social, i) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target={social.href.startsWith("http") ? "_blank" : undefined}
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 10 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                                className="flex items-center gap-4 p-4 rounded-xl glass-card glow-border glow-border-hover transition-all duration-500 group hover:translate-x-2"
                            >
                                <div className={`p-3 rounded-xl bg-gradient-to-br ${social.color} border border-white/[0.04] text-accent group-hover:scale-110 transition-transform duration-500`}>
                                    {social.icon}
                                </div>
                                <div className="flex-1">
                                    <p className="text-text-primary text-sm font-medium">{social.label}</p>
                                    <p className="text-text-muted text-xs font-light truncate">{social.user}</p>
                                </div>
                                <ArrowUpRight size={14} className="text-text-muted/20 group-hover:text-accent transition-all duration-300" />
                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="md:col-span-3"
                    >
                        <form onSubmit={handleSubmit} className="p-7 md:p-8 rounded-2xl glass-card glow-border space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-text-secondary text-xs font-medium mb-2.5">Nome</label>
                                    <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Seu nome" className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-text-primary text-sm placeholder:text-text-muted/40 transition-all duration-300 hover:border-white/[0.1]" />
                                </div>
                                <div>
                                    <label className="block text-text-secondary text-xs font-medium mb-2.5">Email</label>
                                    <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="seu@email.com" className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-text-primary text-sm placeholder:text-text-muted/40 transition-all duration-300 hover:border-white/[0.1]" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-2.5">Mensagem</label>
                                <textarea required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Conte-me sobre seu projeto..." className="w-full px-4 py-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-text-primary text-sm placeholder:text-text-muted/40 transition-all duration-300 resize-none hover:border-white/[0.1]" />
                            </div>
                            {error && <p className="text-red-400 text-xs bg-red-500/5 border border-red-500/10 rounded-lg p-3">{error}</p>}
                            <button type="submit" disabled={sending} className="w-full py-4 px-6 bg-accent text-bg-primary font-semibold text-sm rounded-xl hover:bg-accent-light transition-all duration-500 hover:shadow-[0_0_40px_rgba(16,185,129,0.2)] flex items-center justify-center gap-2.5 disabled:opacity-50">
                                {sending ? <><Loader2 size={16} className="animate-spin" /> Enviando...</> : submitted ? <><CheckCircle size={16} /> Mensagem Enviada!</> : <><Send size={16} /> Enviar Mensagem</>}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
