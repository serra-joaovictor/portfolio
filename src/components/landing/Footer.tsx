"use client";
import { Github, Linkedin, Heart, ArrowUp } from "lucide-react";
import { useProfile } from "@/lib/useProfile";

export default function Footer() {
    const { profile } = useProfile();

    return (
        <footer className="relative border-t border-white/[0.04] py-12">
            <div className="absolute inset-0 bg-bg-secondary/50" />
            <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center">
                            <span className="text-accent font-display font-bold text-xs">JV</span>
                        </div>
                        <div>
                            <span className="font-display font-semibold text-sm text-text-primary">
                                Serra<span className="text-accent">Silva</span>
                            </span>
                            <p className="text-[9px] text-text-muted font-mono tracking-widest">PORTFOLIO © {new Date().getFullYear()}</p>
                        </div>
                    </div>

                    {/* Copyright */}
                    <p className="text-text-muted text-xs flex items-center gap-1.5 font-light">
                        Feito com <Heart size={11} className="text-accent" fill="currentColor" /> e muito café
                    </p>

                    {/* Links */}
                    <div className="flex items-center gap-2">
                        {profile.github_url && (
                            <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl text-text-muted hover:text-accent hover:bg-white/[0.03] transition-all duration-300">
                                <Github size={16} />
                            </a>
                        )}
                        {profile.linkedin_url && (
                            <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl text-text-muted hover:text-accent hover:bg-white/[0.03] transition-all duration-300">
                                <Linkedin size={16} />
                            </a>
                        )}
                        <div className="w-px h-5 bg-white/[0.06] mx-1" />
                        <a href="#hero" className="p-2.5 rounded-xl text-text-muted hover:text-accent hover:bg-white/[0.03] transition-all duration-300">
                            <ArrowUp size={16} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
