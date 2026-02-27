"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { mockProjects, type Project } from "@/lib/data";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [projects, setProjects] = useState<Project[]>(mockProjects);

    useEffect(() => {
        const fetchProjects = async () => {
            const { data } = await supabase
                .from("projects")
                .select("*")
                .order("sort_order", { ascending: true });
            if (data && data.length > 0) setProjects(data);
        };
        fetchProjects();
    }, []);

    return (
        <section id="projects" className="py-32 md:py-40 relative">
            <div className="section-divider absolute top-0 left-0 right-0" />
            <div className="absolute inset-0 bg-dots-premium opacity-15" />

            <div ref={ref} className="relative max-w-6xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20"
                >
                    <span className="font-mono text-accent text-[11px] tracking-[0.3em] uppercase mb-4 block">
            // Projetos
                    </span>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight">
                        Trabalhos recentes<span className="text-accent">.</span>
                    </h2>
                    <p className="text-text-secondary mt-5 max-w-xl text-sm md:text-base leading-relaxed font-light">
                        Uma seleção de projetos que refletem minha experiência em engenharia, IA e desenvolvimento de software.
                    </p>
                </motion.div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
                            className="group relative rounded-2xl glass-card glow-border overflow-hidden transition-all duration-500 hover:translate-y-[-6px] hover:shadow-[0_25px_80px_rgba(16,185,129,0.06)] glow-border-hover"
                        >
                            {/* Project Image */}
                            <div className="relative h-52 overflow-hidden">
                                {project.image_url ? (
                                    <img
                                        src={project.image_url}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-bg-tertiary via-bg-card to-bg-secondary flex items-center justify-center">
                                        <div className="absolute inset-0 bg-grid-premium opacity-30" />
                                        <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 relative z-10">
                                            <span className="text-accent text-2xl font-display font-bold">{project.title.charAt(0)}</span>
                                        </div>
                                    </div>
                                )}
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Featured Badge */}
                                {project.featured && (
                                    <div className="absolute top-3 right-3 px-3 py-1.5 rounded-lg glass text-accent text-[10px] font-mono tracking-[0.15em] uppercase border border-accent/15">
                                        ★ Featured
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="font-display font-semibold text-text-primary mb-2.5 group-hover:text-accent transition-colors duration-500 text-base leading-tight">
                                    {project.title}
                                </h3>
                                <p className="text-text-muted text-xs leading-relaxed mb-5 line-clamp-3 font-light">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-1.5 mb-5">
                                    {project.tags.slice(0, 4).map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-2.5 py-1 text-[10px] font-mono rounded-lg bg-white/[0.03] border border-white/[0.06] text-text-muted hover:border-accent/20 hover:text-accent transition-all duration-300"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                    {project.tags.length > 4 && (
                                        <span className="px-2.5 py-1 text-[10px] font-mono rounded-lg bg-accent/[0.06] border border-accent/15 text-accent">
                                            +{project.tags.length - 4}
                                        </span>
                                    )}
                                </div>

                                {/* Links */}
                                <div className="flex items-center gap-4 pt-4 border-t border-white/[0.04]">
                                    {project.github_url && (
                                        <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent transition-all duration-300 group/link">
                                            <Github size={13} className="group-hover/link:scale-110 transition-transform" />
                                            <span>Código</span>
                                        </a>
                                    )}
                                    {project.demo_url && (
                                        <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent transition-all duration-300 group/link">
                                            <ExternalLink size={13} className="group-hover/link:scale-110 transition-transform" />
                                            <span>Demo</span>
                                        </a>
                                    )}
                                    <div className="ml-auto">
                                        <ArrowUpRight size={16} className="text-text-muted/20 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-500" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
