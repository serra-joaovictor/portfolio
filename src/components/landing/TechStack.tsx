"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Skill {
    id: string;
    name: string;
    icon: string;
    category: string;
    sort_order: number;
}

const categoryConfig: Record<string, { title: string; gradient: string }> = {
    hardware: { title: "🔧 Hardware", gradient: "from-orange-500/15 to-orange-600/5" },
    software: { title: "💻 Software", gradient: "from-emerald-500/15 to-emerald-600/5" },
    ai: { title: "🧠 IA / Machine Learning", gradient: "from-purple-500/15 to-purple-600/5" },
    tools: { title: "🛠️ Ferramentas", gradient: "from-blue-500/15 to-blue-600/5" },
};

export default function TechStack() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSkills = async () => {
            const { data } = await supabase.from("skills").select("*").order("sort_order", { ascending: true });
            if (data && data.length > 0) setSkills(data);
            setLoading(false);
        };
        fetchSkills();
    }, []);

    // Group skills by category
    const grouped: Record<string, Skill[]> = {};
    for (const skill of skills) {
        if (!grouped[skill.category]) grouped[skill.category] = [];
        grouped[skill.category].push(skill);
    }

    const categories = Object.entries(grouped);

    if (!loading && skills.length === 0) return null; // Hide section if no skills

    return (
        <section id="techstack" className="py-32 md:py-40 relative">
            <div className="section-divider absolute top-0 left-0 right-0" />
            <div className="absolute inset-0 bg-grid-premium opacity-15" />

            <div ref={ref} className="relative max-w-6xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20"
                >
                    <span className="font-mono text-accent text-[11px] tracking-[0.3em] uppercase mb-4 block">
            // Tech Stack
                    </span>
                    <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-text-primary tracking-tight">
                        Habilidades<span className="text-accent">.</span>
                    </h2>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categories.map(([key, catSkills], catIdx) => {
                        const config = categoryConfig[key] || { title: key, gradient: "from-zinc-500/15 to-zinc-600/5" };
                        return (
                            <motion.div
                                key={key}
                                initial={{ opacity: 0, y: 30 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.12 * catIdx, ease: [0.16, 1, 0.3, 1] }}
                                className="group p-7 rounded-2xl glass-card glow-border glow-border-hover transition-all duration-500"
                            >
                                {/* Category Header */}
                                <div className="flex items-center gap-4 mb-6">
                                    <div className={`p-3 rounded-xl bg-gradient-to-br ${config.gradient} border border-white/[0.04] text-lg group-hover:scale-110 transition-transform duration-500`}>
                                        {config.title.split(" ")[0]}
                                    </div>
                                    <div>
                                        <h3 className="font-display font-semibold text-lg text-text-primary">{config.title.split(" ").slice(1).join(" ")}</h3>
                                        <p className="text-[11px] text-text-muted font-mono">{catSkills.length} tecnologias</p>
                                    </div>
                                </div>

                                {/* Skills Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                                    {catSkills.map((skill, i) => (
                                        <motion.div
                                            key={skill.id}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                            transition={{ duration: 0.3, delay: 0.15 * catIdx + 0.04 * i }}
                                            className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:border-accent/20 hover:bg-accent/[0.03] transition-all duration-300 cursor-default group/item"
                                        >
                                            <span className="text-sm group-hover/item:scale-125 transition-transform duration-300">
                                                {skill.icon}
                                            </span>
                                            <span className="text-xs text-text-secondary group-hover/item:text-text-primary transition-colors font-medium truncate">
                                                {skill.name}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
