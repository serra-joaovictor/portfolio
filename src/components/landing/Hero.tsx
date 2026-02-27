"use client";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Sparkles } from "lucide-react";
import { useProfile } from "@/lib/useProfile";

export default function Hero() {
    const { profile } = useProfile();
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Deep Background Layers */}
            <div className="absolute inset-0 bg-bg-primary" />
            <div className="absolute inset-0 bg-grid-premium opacity-40" />

            {/* Radial Gradient Orbs */}
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent/[0.04] rounded-full blur-[150px] animate-pulse-slow" />
            <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-emerald-900/[0.06] rounded-full blur-[130px] animate-pulse-slow" style={{ animationDelay: "2s" }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-accent/[0.03] to-transparent rounded-full" />

            {/* Rotating Ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] animate-rotate-slow opacity-10 pointer-events-none">
                <div className="w-full h-full rounded-full border border-dashed border-accent/30" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] animate-rotate-slow opacity-10 pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "45s" }}>
                <div className="w-full h-full rounded-full border border-accent/20" />
            </div>

            {/* Circuit Node Decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Top-left circuit */}
                <svg className="absolute top-24 left-8 opacity-[0.07]" width="300" height="200" viewBox="0 0 300 200">
                    <path d="M20 100 H100 V30 H200 V100 H260" stroke="#10B981" strokeWidth="1" fill="none" />
                    <circle cx="100" cy="100" r="4" fill="#10B981" /><circle cx="100" cy="30" r="4" fill="#10B981" />
                    <circle cx="200" cy="30" r="4" fill="#10B981" /><circle cx="200" cy="100" r="4" fill="#10B981" />
                    <rect x="130" y="80" width="40" height="40" rx="4" stroke="#10B981" strokeWidth="1" fill="none" opacity="0.5" />
                </svg>
                {/* Bottom-right circuit */}
                <svg className="absolute bottom-24 right-8 opacity-[0.07]" width="280" height="180" viewBox="0 0 280 180">
                    <path d="M20 90 H70 V30 H140 V90 H190 V150 H260" stroke="#10B981" strokeWidth="1" fill="none" />
                    <circle cx="70" cy="90" r="4" fill="#10B981" /><circle cx="140" cy="30" r="4" fill="#10B981" />
                    <circle cx="190" cy="90" r="4" fill="#10B981" /><circle cx="190" cy="150" r="4" fill="#10B981" />
                    <circle cx="140" cy="90" r="8" stroke="#10B981" strokeWidth="1" fill="none" opacity="0.5" />
                </svg>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-10 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass border border-accent/15 hover:border-accent/30 transition-all duration-500"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                    </span>
                    <span className="text-[11px] text-text-secondary font-mono tracking-[0.2em] uppercase">
                        Disponível para projetos
                    </span>
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display font-bold text-[3.2rem] sm:text-[4.5rem] md:text-[5.5rem] lg:text-[7rem] text-text-primary leading-[0.9] tracking-[-0.03em] mb-6"
                >
                    João Victor
                    <br />
                    <span className="text-gradient">Serra Silva</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className="mb-12"
                >
                    <p className="font-mono text-xs sm:text-sm text-text-muted tracking-[0.25em] uppercase">
                        Electrical Engineering
                        <span className="inline-block mx-3 w-8 h-px bg-accent/40 align-middle" />
                        AI & Embedded Systems
                    </p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="#projects"
                        className="group relative px-8 py-4 bg-accent text-bg-primary font-semibold rounded-xl text-sm tracking-wide hover:bg-accent-light transition-all duration-500 hover:shadow-[0_0_40px_rgba(16,185,129,0.25)] overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            <Sparkles size={15} />
                            Ver Portfólio
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-accent-light to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-4 glass-card rounded-xl text-text-primary font-semibold text-sm tracking-wide hover:border-accent/30 glow-border-hover transition-all duration-500"
                    >
                        Entre em Contato
                    </a>
                </motion.div>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="mt-16 flex items-center justify-center gap-3"
                >
                    {[
                        ...(profile.github_url ? [{ icon: <Github size={18} />, href: profile.github_url, label: "GitHub" }] : []),
                        ...(profile.linkedin_url ? [{ icon: <Linkedin size={18} />, href: profile.linkedin_url, label: "LinkedIn" }] : []),
                    ].map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                            className="p-3.5 rounded-xl glass border border-white/[0.04] hover:border-accent/25 text-text-muted hover:text-accent transition-all duration-500 group hover:shadow-[0_0_20px_rgba(16,185,129,0.08)]"
                        >
                            <span className="block group-hover:scale-110 transition-transform duration-300">{social.icon}</span>
                        </a>
                    ))}
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-2"
                >
                    <span className="text-[9px] text-text-muted font-mono tracking-[0.3em] uppercase">Scroll</span>
                    <ArrowDown size={14} className="text-accent/50" />
                </motion.div>
            </motion.div>
        </section>
    );
}
