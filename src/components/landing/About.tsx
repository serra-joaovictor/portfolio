"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { mockProfile } from "@/lib/data";
import { GraduationCap, Briefcase, FlaskConical, Download } from "lucide-react";

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [aboutText, setAboutText] = useState(mockProfile.about_text);
    const [resumeUrl, setResumeUrl] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            const { data } = await supabase.from("profile").select("about_text, resume_url").limit(1).single();
            if (data) {
                if (data.about_text) setAboutText(data.about_text);
                if (data.resume_url) setResumeUrl(data.resume_url);
            }
        };
        fetchProfile();
    }, []);

    const highlights = [
        { icon: <GraduationCap size={22} />, title: "UFMA", desc: "Engenharia Elétrica", accent: "from-blue-500/20 to-blue-600/5" },
        { icon: <Briefcase size={22} />, title: "Insight EJ", desc: "Empresa Júnior", accent: "from-emerald-500/20 to-emerald-600/5" },
        { icon: <FlaskConical size={22} />, title: "IC / Pesquisa", desc: "Iniciação Científica", accent: "from-purple-500/20 to-purple-600/5" },
    ];

    return (
        <section id="about" className="py-32 md:py-40 relative">
            <div className="section-divider absolute top-0 left-0 right-0" />
            <div className="absolute inset-0 bg-dots-premium opacity-20" />

            <div ref={ref} className="relative max-w-6xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20"
                >
                    <span className="font-mono text-accent text-[11px] tracking-[0.3em] uppercase mb-4 block">
            // Sobre Mim
                    </span>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight">
                        Quem sou eu<span className="text-accent">.</span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-5 gap-12 lg:gap-16 items-start">
                    {/* Photo / Avatar area */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="md:col-span-2"
                    >
                        <div className="relative aspect-square max-w-sm mx-auto md:mx-0 rounded-2xl overflow-hidden border-gradient">
                            <div className="absolute inset-[1px] rounded-2xl bg-gradient-to-br from-bg-tertiary via-bg-card to-bg-secondary flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-grid-premium opacity-30" />
                                <div className="text-center p-8 relative z-10">
                                    <div className="w-32 h-32 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-5 animate-pulse-glow">
                                        <span className="font-display font-bold text-5xl text-accent">JV</span>
                                    </div>
                                    <p className="font-display font-semibold text-xl text-text-primary">João Victor</p>
                                    <p className="text-sm text-text-secondary mt-1">Eng. Elétrica • UFMA</p>
                                    <div className="mt-3 flex items-center justify-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-accent" />
                                        <span className="text-[10px] text-text-muted font-mono tracking-wider">DISPONÍVEL</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Text & Highlights */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="md:col-span-3 space-y-10"
                    >
                        <p className="text-text-secondary text-base md:text-lg leading-[1.8] font-light">
                            {aboutText}
                        </p>

                        {/* Highlight Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {highlights.map((item, i) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                                    className={`group p-5 rounded-xl glass-card glow-border glow-border-hover transition-all duration-500 hover:translate-y-[-3px]`}
                                >
                                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.accent} flex items-center justify-center mb-4 text-accent group-hover:scale-110 transition-transform duration-500`}>
                                        {item.icon}
                                    </div>
                                    <h3 className="font-display font-semibold text-text-primary text-sm mb-1">{item.title}</h3>
                                    <p className="text-text-muted text-xs">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Resume Button */}
                        {resumeUrl && (
                            <a
                                href={resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                download
                                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-card glow-border text-accent text-sm font-medium hover:bg-accent/[0.06] transition-all duration-500 hover:border-accent/40 group"
                            >
                                <Download size={16} className="group-hover:translate-y-0.5 transition-transform duration-300" />
                                Download Currículo
                            </a>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
