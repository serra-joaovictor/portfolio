"use client";
import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { uploadImage } from "@/lib/storage";
import { Save, CheckCircle, Upload, Loader2, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";

export default function AdminProfile() {
    const [profile, setProfile] = useState({
        id: "",
        about_text: "",
        resume_url: "",
        hero_title: "João Victor Serra Silva",
        hero_subtitle: "Electrical Engineering | AI & Embedded Systems Developer",
        github_url: "",
        linkedin_url: "",
        email: "",
        location: "",
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data, error } = await supabase.from("profile").select("*").limit(1).single();
                if (data) {
                    setProfile({
                        id: data.id || "",
                        about_text: data.about_text || "",
                        resume_url: data.resume_url || "",
                        hero_title: data.hero_title || "João Victor Serra Silva",
                        hero_subtitle: data.hero_subtitle || "Electrical Engineering | AI & Embedded Systems Developer",
                        github_url: data.github_url || "",
                        linkedin_url: data.linkedin_url || "",
                        email: data.email || "",
                        location: data.location || "",
                    });
                } else if (error && error.code === "PGRST116") {
                    const { data: newProfile } = await supabase
                        .from("profile")
                        .insert([{
                            about_text: "",
                            resume_url: "",
                            hero_title: "João Victor Serra Silva",
                            hero_subtitle: "Electrical Engineering | AI & Embedded Systems Developer",
                            github_url: "",
                            linkedin_url: "",
                            email: "",
                            location: "",
                        }])
                        .select()
                        .single();
                    if (newProfile) setProfile(newProfile);
                }
            } catch { }
            setLoading(false);
        };
        fetchProfile();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            const payload = {
                about_text: profile.about_text,
                resume_url: profile.resume_url,
                hero_title: profile.hero_title,
                hero_subtitle: profile.hero_subtitle,
                github_url: profile.github_url,
                linkedin_url: profile.linkedin_url,
                email: profile.email,
                location: profile.location,
            };

            if (!profile.id) {
                const { data, error } = await supabase.from("profile").insert([payload]).select().single();
                if (error) throw error;
                if (data) setProfile(data);
            } else {
                const { error } = await supabase.from("profile").update(payload).eq("id", profile.id);
                if (error) throw error;
            }
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) { alert("Máximo 10MB."); return; }
        setUploading(true);
        setUploadSuccess(false);
        try {
            const url = await uploadImage(file, "profile");
            setProfile((prev) => ({ ...prev, resume_url: url }));
            setUploadSuccess(true);
            setTimeout(() => setUploadSuccess(false), 3000);
        } catch (err: any) {
            alert(`Erro no upload: ${err.message}`);
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 size={24} className="text-accent animate-spin" />
                <span className="ml-3 text-text-muted text-sm">Carregando perfil...</span>
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-3xl">
            <div>
                <h1 className="font-display font-bold text-2xl text-text-primary">Perfil</h1>
                <p className="text-text-muted text-sm mt-1">Edite as informações do seu perfil público</p>
            </div>

            {/* Hero Settings */}
            <div className="p-6 rounded-xl bg-bg-card border border-border space-y-4">
                <h2 className="font-display font-semibold text-base text-text-primary">Seção Hero</h2>
                <div>
                    <label className="block text-text-secondary text-xs font-medium mb-1.5">Título Principal</label>
                    <input type="text" value={profile.hero_title} onChange={(e) => setProfile({ ...profile, hero_title: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                </div>
                <div>
                    <label className="block text-text-secondary text-xs font-medium mb-1.5">Subtítulo</label>
                    <input type="text" value={profile.hero_subtitle} onChange={(e) => setProfile({ ...profile, hero_subtitle: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                </div>
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-xl bg-bg-card border border-border space-y-4">
                <h2 className="font-display font-semibold text-base text-text-primary">Links Sociais</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="flex items-center gap-1.5 text-text-secondary text-xs font-medium mb-1.5">
                            <Github size={12} /> GitHub
                        </label>
                        <input type="url" value={profile.github_url} onChange={(e) => setProfile({ ...profile, github_url: e.target.value })} placeholder="https://github.com/seu-usuario" className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                    </div>
                    <div>
                        <label className="flex items-center gap-1.5 text-text-secondary text-xs font-medium mb-1.5">
                            <Linkedin size={12} /> LinkedIn
                        </label>
                        <input type="url" value={profile.linkedin_url} onChange={(e) => setProfile({ ...profile, linkedin_url: e.target.value })} placeholder="https://linkedin.com/in/seu-perfil" className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                    </div>
                    <div>
                        <label className="flex items-center gap-1.5 text-text-secondary text-xs font-medium mb-1.5">
                            <Mail size={12} /> Email
                        </label>
                        <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} placeholder="seu@email.com" className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                    </div>
                    <div>
                        <label className="flex items-center gap-1.5 text-text-secondary text-xs font-medium mb-1.5">
                            <MapPin size={12} /> Localização
                        </label>
                        <input type="text" value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} placeholder="São Luís, MA — Brasil" className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                    </div>
                </div>
            </div>

            {/* About */}
            <div className="p-6 rounded-xl bg-bg-card border border-border space-y-4">
                <h2 className="font-display font-semibold text-base text-text-primary">Sobre Mim</h2>
                <div>
                    <label className="block text-text-secondary text-xs font-medium mb-1.5">Texto (Sobre)</label>
                    <textarea rows={6} value={profile.about_text} onChange={(e) => setProfile({ ...profile, about_text: e.target.value })} className="w-full px-4 py-3 rounded-lg bg-bg-primary border border-border text-text-primary text-sm resize-none leading-relaxed" />
                    <p className="text-[11px] text-text-muted mt-1">{(profile.about_text || "").length} caracteres</p>
                </div>
            </div>

            {/* Resume */}
            <div className="p-6 rounded-xl bg-bg-card border border-border space-y-4">
                <h2 className="font-display font-semibold text-base text-text-primary">Currículo</h2>
                {profile.resume_url && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-accent/5 border border-accent/15">
                        <FileText size={16} className="text-accent flex-shrink-0" />
                        <a href={profile.resume_url} target="_blank" rel="noopener noreferrer" className="text-accent text-xs hover:underline truncate flex-1">{profile.resume_url}</a>
                    </div>
                )}
                <div
                    onClick={() => !uploading && fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${uploading ? "border-accent/30 opacity-60 cursor-wait" : uploadSuccess ? "border-accent/50 bg-accent/5" : "border-border hover:border-accent/30 cursor-pointer"}`}
                >
                    {uploading ? (
                        <div className="flex items-center justify-center gap-2"><Loader2 size={20} className="text-accent animate-spin" /><span className="text-text-muted text-sm">Enviando...</span></div>
                    ) : uploadSuccess ? (
                        <div className="flex items-center justify-center gap-2"><CheckCircle size={20} className="text-accent" /><span className="text-accent text-sm font-medium">Upload concluído!</span></div>
                    ) : (
                        <><Upload size={24} className="text-text-muted mx-auto mb-2" /><p className="text-text-muted text-sm">Clique para upload (PDF, máx. 10MB)</p></>
                    )}
                </div>
                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx,image/*" onChange={handleResumeUpload} className="hidden" />
            </div>

            {/* Save */}
            <div className="flex justify-end">
                <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-6 py-3 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all duration-300 disabled:opacity-50 min-w-[160px] justify-center">
                    {saving ? <><Loader2 size={16} className="animate-spin" /> Salvando...</> : saved ? <><CheckCircle size={16} /> Salvo!</> : <><Save size={16} /> Salvar Alterações</>}
                </button>
            </div>
        </div>
    );
}
