"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Início", href: "#hero" },
    { label: "Sobre", href: "#about" },
    { label: "Skills", href: "#techstack" },
    { label: "Projetos", href: "#projects" },
    { label: "Certificados", href: "#certificates" },
    { label: "Contato", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 50);

            // Track active section
            const sections = navLinks.map((l) => l.href.replace("#", ""));
            for (const id of sections.reverse()) {
                const el = document.getElementById(id);
                if (el && el.getBoundingClientRect().top <= 120) {
                    setActiveSection(id);
                    break;
                }
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled
                    ? "glass-strong shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#hero" className="flex items-center gap-3 group">
                    <div className="relative w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center overflow-hidden group-hover:border-accent/40 transition-all duration-500">
                        <span className="text-accent font-display font-bold text-sm relative z-10">JV</span>
                        <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    <div className="hidden sm:block">
                        <span className="font-display font-semibold text-text-primary text-sm tracking-tight">
                            Serra<span className="text-accent">Silva</span>
                        </span>
                        <p className="text-[10px] text-text-muted font-mono tracking-wider">ENGINEER & DEVELOPER</p>
                    </div>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-0.5 p-1 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href.replace("#", "");
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`relative px-4 py-2 text-xs font-medium rounded-lg transition-all duration-300 ${isActive
                                        ? "text-accent"
                                        : "text-text-secondary hover:text-text-primary"
                                    }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeNav"
                                        className="absolute inset-0 bg-accent/[0.08] rounded-lg border border-accent/15"
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{link.label}</span>
                            </a>
                        );
                    })}
                </div>

                {/* CTA */}
                <a
                    href="#contact"
                    className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-accent text-bg-primary font-semibold text-xs rounded-lg hover:bg-accent-light transition-all duration-300 hover:shadow-[0_0_25px_rgba(16,185,129,0.25)] tracking-wide uppercase"
                >
                    Contato
                </a>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden text-text-primary p-2.5 hover:bg-white/5 rounded-xl transition-colors"
                >
                    {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="md:hidden glass-strong border-t border-border overflow-hidden"
                    >
                        <div className="px-6 py-5 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="px-4 py-3 text-text-secondary hover:text-accent hover:bg-white/[0.03] rounded-xl transition-all text-sm font-medium"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setMobileOpen(false)}
                                className="mt-3 text-center px-5 py-3 bg-accent text-bg-primary font-semibold text-sm rounded-xl"
                            >
                                Entre em Contato
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
