"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { mockCertificates, type Certificate } from "@/lib/data";
import { Award, Calendar, ExternalLink } from "lucide-react";

export default function Certificates() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [certificates, setCertificates] = useState<Certificate[]>(mockCertificates);

    useEffect(() => {
        const fetchCerts = async () => {
            const { data } = await supabase
                .from("certificates")
                .select("*")
                .order("sort_order", { ascending: true });
            if (data && data.length > 0) setCertificates(data);
        };
        fetchCerts();
    }, []);

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString("pt-BR", { month: "short", year: "numeric" });
    };

    const categoryColors: Record<string, { bg: string; text: string; border: string }> = {
        ai: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
        embedded: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" },
        web: { bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/20" },
        hardware: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20" },
        course: { bg: "bg-zinc-500/10", text: "text-zinc-400", border: "border-zinc-500/20" },
    };

    return (
        <section id="certificates" className="py-32 md:py-40 relative">
            <div className="section-divider absolute top-0 left-0 right-0" />
            <div className="absolute inset-0 bg-grid-premium opacity-10" />

            <div ref={ref} className="relative max-w-6xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20"
                >
                    <span className="font-mono text-accent text-[11px] tracking-[0.3em] uppercase mb-4 block">
            // Certificados &amp; Formação
                    </span>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight">
                        Educação contínua<span className="text-accent">.</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-5 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-border to-transparent" />

                    <div className="space-y-5">
                        {certificates.map((cert, i) => {
                            const colors = categoryColors[cert.category] || categoryColors.course;
                            return (
                                <motion.div
                                    key={cert.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
                                    className="relative pl-14 md:pl-22 group"
                                >
                                    {/* Timeline Dot */}
                                    <div className="absolute left-3.5 md:left-6.5 top-7 z-10">
                                        <div className="w-3.5 h-3.5 rounded-full bg-bg-primary border-2 border-accent/40 group-hover:border-accent group-hover:bg-accent/20 transition-all duration-500 group-hover:shadow-[0_0_16px_rgba(16,185,129,0.3)]" />
                                    </div>

                                    {/* Card */}
                                    <div className="p-5 md:p-6 rounded-xl glass-card glow-border glow-border-hover transition-all duration-500 hover:translate-x-2">
                                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                            <div className="flex gap-4 flex-1">
                                                {/* Cert Image/Icon */}
                                                {cert.image_url ? (
                                                    <img src={cert.image_url} alt={cert.name} className="w-14 h-14 rounded-xl object-cover border border-white/[0.06] flex-shrink-0 hidden sm:block" />
                                                ) : (
                                                    <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0 hidden sm:block`}>
                                                        <Award size={22} className={colors.text} />
                                                    </div>
                                                )}

                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                                                        <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-mono rounded-lg border ${colors.bg} ${colors.text} ${colors.border}`}>
                                                            {cert.category.toUpperCase()}
                                                        </span>
                                                        {cert.completion_date && (
                                                            <span className="flex items-center gap-1 text-[11px] text-text-muted">
                                                                <Calendar size={10} />
                                                                {formatDate(cert.completion_date)}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h3 className="font-display font-semibold text-text-primary text-sm md:text-base group-hover:text-accent transition-colors duration-300 leading-tight">
                                                        {cert.name}
                                                    </h3>
                                                    <p className="text-text-muted text-xs mt-1.5 font-light">{cert.institution}</p>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            {cert.pdf_url && cert.pdf_url !== "#" && (
                                                <a
                                                    href={cert.pdf_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs text-text-muted hover:text-accent glass border border-white/[0.04] hover:border-accent/25 transition-all duration-300 flex-shrink-0"
                                                >
                                                    <ExternalLink size={12} />
                                                    Ver Certificado
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
