"use client";
import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { uploadImage } from "@/lib/storage";
import type { Project } from "@/lib/data";
import {
    Plus,
    Pencil,
    Trash2,
    X,
    Save,
    Github,
    ExternalLink,
    Search,
    Upload,
    Loader2,
    ImageIcon,
} from "lucide-react";

export default function AdminProjects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [isNew, setIsNew] = useState(false);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const emptyProject: Project = {
        id: "",
        title: "",
        description: "",
        image_url: "",
        tags: [],
        github_url: "",
        demo_url: "",
        featured: false,
        sort_order: 0,
    };

    const [form, setForm] = useState<Project>(emptyProject);
    const [tagInput, setTagInput] = useState("");

    // Fetch projects from Supabase
    const fetchProjects = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("projects")
            .select("*")
            .order("sort_order", { ascending: true });

        if (!error && data) {
            setProjects(data);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const openNew = () => {
        setForm({ ...emptyProject });
        setIsNew(true);
        setShowForm(true);
        setImageFile(null);
        setImagePreview("");
    };

    const openEdit = (project: Project) => {
        setForm({ ...project });
        setIsNew(false);
        setShowForm(true);
        setImageFile(null);
        setImagePreview(project.image_url || "");
    };

    const closeForm = () => {
        setShowForm(false);
        setIsNew(false);
        setForm(emptyProject);
        setTagInput("");
        setImageFile(null);
        setImagePreview("");
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const addTag = () => {
        if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
            setForm({ ...form, tags: [...form.tags, tagInput.trim()] });
            setTagInput("");
        }
    };

    const removeTag = (tag: string) => {
        setForm({ ...form, tags: form.tags.filter((t) => t !== tag) });
    };

    const handleSave = async () => {
        if (!form.title || !form.description) return;
        setSaving(true);

        try {
            let imageUrl = form.image_url;

            // Upload image if a new file was selected
            if (imageFile) {
                imageUrl = await uploadImage(imageFile, "projects");
            }

            const payload = {
                title: form.title,
                description: form.description,
                image_url: imageUrl,
                tags: form.tags,
                github_url: form.github_url,
                demo_url: form.demo_url,
                featured: form.featured,
                sort_order: form.sort_order || projects.length + 1,
            };

            if (isNew) {
                const { error } = await supabase.from("projects").insert([payload]);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from("projects")
                    .update(payload)
                    .eq("id", form.id);
                if (error) throw error;
            }

            await fetchProjects();
            closeForm();
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Tem certeza que deseja excluir este projeto?")) return;

        const { error } = await supabase.from("projects").delete().eq("id", id);
        if (!error) {
            setProjects(projects.filter((p) => p.id !== id));
        }
    };

    const filtered = projects.filter(
        (p) =>
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display font-bold text-2xl text-text-primary">Projetos</h1>
                    <p className="text-text-muted text-sm mt-1">
                        Gerencie os projetos do seu portfólio ({projects.length} registros)
                    </p>
                </div>
                <button
                    onClick={openNew}
                    className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,126,0.3)]"
                >
                    <Plus size={16} />
                    Novo Projeto
                </button>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                    type="text"
                    placeholder="Buscar por título ou tecnologia..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-bg-card border border-border text-text-primary text-sm placeholder:text-text-muted/50"
                />
            </div>

            {/* Loading */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 size={24} className="text-accent animate-spin" />
                    <span className="ml-3 text-text-muted text-sm">Carregando projetos...</span>
                </div>
            ) : (
                /* Projects Table */
                <div className="rounded-xl border border-border overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-bg-card border-b border-border">
                                    <th className="text-left py-3 px-4 text-xs text-text-muted font-medium uppercase tracking-wider">Projeto</th>
                                    <th className="text-left py-3 px-4 text-xs text-text-muted font-medium uppercase tracking-wider hidden md:table-cell">Tags</th>
                                    <th className="text-left py-3 px-4 text-xs text-text-muted font-medium uppercase tracking-wider hidden sm:table-cell">Links</th>
                                    <th className="text-right py-3 px-4 text-xs text-text-muted font-medium uppercase tracking-wider">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((project) => (
                                    <tr key={project.id} className="border-b border-border/50 hover:bg-white/[0.01] transition-colors">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-3">
                                                {project.image_url ? (
                                                    <img
                                                        src={project.image_url}
                                                        alt={project.title}
                                                        className="w-10 h-10 rounded-lg object-cover border border-border/50 flex-shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                                                        <span className="text-accent text-sm font-bold">{project.title.charAt(0)}</span>
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="text-sm text-text-primary font-medium line-clamp-1">
                                                        {project.title}
                                                        {project.featured && (
                                                            <span className="ml-2 px-1.5 py-0.5 text-[9px] font-mono bg-accent/10 text-accent border border-accent/20 rounded">★</span>
                                                        )}
                                                    </p>
                                                    <p className="text-[11px] text-text-muted line-clamp-1 max-w-xs">{project.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 hidden md:table-cell">
                                            <div className="flex flex-wrap gap-1">
                                                {project.tags.slice(0, 3).map((tag) => (
                                                    <span key={tag} className="px-2 py-0.5 text-[10px] font-mono rounded bg-bg-primary border border-border/50 text-text-muted">{tag}</span>
                                                ))}
                                                {project.tags.length > 3 && <span className="px-2 py-0.5 text-[10px] text-accent">+{project.tags.length - 3}</span>}
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 hidden sm:table-cell">
                                            <div className="flex items-center gap-2">
                                                {project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent"><Github size={14} /></a>}
                                                {project.demo_url && <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent"><ExternalLink size={14} /></a>}
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center justify-end gap-1">
                                                <button onClick={() => openEdit(project)} className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/5 transition-all"><Pencil size={14} /></button>
                                                <button onClick={() => handleDelete(project.id)} className="p-2 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-500/5 transition-all"><Trash2 size={14} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="py-12 text-center text-text-muted text-sm">
                                            {projects.length === 0 ? "Nenhum projeto cadastrado. Clique em \"Novo Projeto\" para começar!" : "Nenhum projeto encontrado."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal Form */}
            {showForm && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-bg-secondary border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-5 border-b border-border sticky top-0 bg-bg-secondary z-10">
                            <h2 className="font-display font-semibold text-lg text-text-primary">
                                {isNew ? "Novo Projeto" : "Editar Projeto"}
                            </h2>
                            <button onClick={closeForm} className="text-text-muted hover:text-text-primary p-1"><X size={18} /></button>
                        </div>

                        <div className="p-5 space-y-4">
                            {/* Image Upload */}
                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Imagem do Projeto</label>
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="relative group border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-accent/40 transition-all duration-300"
                                >
                                    {imagePreview ? (
                                        <div className="relative h-44">
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <span className="text-white text-xs font-medium flex items-center gap-1.5">
                                                    <Upload size={14} /> Trocar imagem
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-32 flex flex-col items-center justify-center gap-2 text-text-muted">
                                            <ImageIcon size={28} className="text-text-muted/40" />
                                            <span className="text-xs">Clique para selecionar uma imagem</span>
                                            <span className="text-[10px] text-text-muted/50">PNG, JPG, WebP (máx. 5MB)</span>
                                        </div>
                                    )}
                                </div>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Título *</label>
                                <input
                                    type="text"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    placeholder="Nome do projeto"
                                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Descrição *</label>
                                <textarea
                                    rows={3}
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    placeholder="Descreva o projeto..."
                                    className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm resize-none"
                                />
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Tecnologias (Tags)</label>
                                <div className="flex gap-2 mb-2">
                                    <input
                                        type="text"
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                                        placeholder="Ex: React, Python..."
                                        className="flex-1 px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm"
                                    />
                                    <button type="button" onClick={addTag} className="px-4 py-2.5 rounded-lg bg-accent/10 border border-accent/20 text-accent text-sm hover:bg-accent/20 transition-all">
                                        +
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {form.tags.map((tag) => (
                                        <span key={tag} className="flex items-center gap-1 px-2.5 py-1 text-xs font-mono rounded-md bg-accent/10 border border-accent/20 text-accent">
                                            {tag}
                                            <button onClick={() => removeTag(tag)} className="hover:text-red-400 ml-0.5"><X size={11} /></button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-text-secondary text-xs font-medium mb-1.5">GitHub URL</label>
                                    <input type="url" value={form.github_url} onChange={(e) => setForm({ ...form, github_url: e.target.value })} placeholder="https://github.com/..." className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                                </div>
                                <div>
                                    <label className="block text-text-secondary text-xs font-medium mb-1.5">Demo URL</label>
                                    <input type="url" value={form.demo_url} onChange={(e) => setForm({ ...form, demo_url: e.target.value })} placeholder="https://..." className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                                </div>
                            </div>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="w-4 h-4 rounded border-border accent-accent" />
                                <span className="text-text-secondary text-sm">Projeto em destaque</span>
                            </label>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex justify-end gap-3 p-5 border-t border-border sticky bottom-0 bg-bg-secondary">
                            <button onClick={closeForm} className="px-5 py-2.5 rounded-lg border border-border text-text-secondary text-sm hover:bg-white/[0.03] transition-all">Cancelar</button>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px] justify-center"
                            >
                                {saving ? (
                                    <>
                                        <Loader2 size={14} className="animate-spin" />
                                        Salvando...
                                    </>
                                ) : (
                                    <>
                                        <Save size={14} />
                                        Salvar
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
