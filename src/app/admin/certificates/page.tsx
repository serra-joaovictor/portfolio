"use client";
import { useState, useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { uploadImage } from "@/lib/storage";
import type { Certificate } from "@/lib/data";
import {
    Plus,
    Pencil,
    Trash2,
    X,
    Save,
    Award,
    Calendar,
    Search,
    Upload,
    Loader2,
    ImageIcon,
} from "lucide-react";

export default function AdminCertificates() {
    const [certs, setCerts] = useState<Certificate[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [isNew, setIsNew] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const emptyCert: Certificate = {
        id: "",
        name: "",
        institution: "",
        completion_date: "",
        image_url: "",
        pdf_url: "",
        category: "course",
        sort_order: 0,
    };

    const [form, setForm] = useState<Certificate>(emptyCert);

    const fetchCerts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("certificates")
            .select("*")
            .order("sort_order", { ascending: true });

        if (!error && data) {
            setCerts(data);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCerts();
    }, []);

    const openNew = () => {
        setForm({ ...emptyCert });
        setIsNew(true);
        setShowForm(true);
        setImageFile(null);
        setImagePreview("");
    };

    const openEdit = (cert: Certificate) => {
        setForm({ ...cert });
        setIsNew(false);
        setShowForm(true);
        setImageFile(null);
        setImagePreview(cert.image_url || "");
    };

    const closeForm = () => {
        setShowForm(false);
        setIsNew(false);
        setForm(emptyCert);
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

    const handleSave = async () => {
        if (!form.name || !form.institution) return;
        setSaving(true);

        try {
            let imageUrl = form.image_url;

            if (imageFile) {
                imageUrl = await uploadImage(imageFile, "certificates");
            }

            const payload = {
                name: form.name,
                institution: form.institution,
                completion_date: form.completion_date || null,
                image_url: imageUrl,
                pdf_url: form.pdf_url,
                category: form.category,
                sort_order: form.sort_order || certs.length + 1,
            };

            if (isNew) {
                const { error } = await supabase.from("certificates").insert([payload]);
                if (error) throw error;
            } else {
                const { error } = await supabase
                    .from("certificates")
                    .update(payload)
                    .eq("id", form.id);
                if (error) throw error;
            }

            await fetchCerts();
            closeForm();
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Tem certeza que deseja excluir este certificado?")) return;

        const { error } = await supabase.from("certificates").delete().eq("id", id);
        if (!error) {
            setCerts(certs.filter((c) => c.id !== id));
        }
    };

    const formatDate = (dateStr: string) => {
        if (!dateStr) return "—";
        return new Date(dateStr).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });
    };

    const categoryLabels: Record<string, string> = {
        ai: "IA", embedded: "Embarcados", web: "Web", hardware: "Hardware", course: "Curso",
    };

    const categoryColors: Record<string, string> = {
        ai: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        embedded: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        web: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        hardware: "bg-orange-500/10 text-orange-400 border-orange-500/20",
        course: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    };

    const filtered = certs.filter(
        (c) =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.institution.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display font-bold text-2xl text-text-primary">Certificados</h1>
                    <p className="text-text-muted text-sm mt-1">
                        Gerencie seus certificados e formações ({certs.length} registros)
                    </p>
                </div>
                <button
                    onClick={openNew}
                    className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all duration-300"
                >
                    <Plus size={16} /> Novo Certificado
                </button>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                    type="text"
                    placeholder="Buscar por nome ou instituição..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-bg-card border border-border text-text-primary text-sm placeholder:text-text-muted/50"
                />
            </div>

            {/* Loading */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 size={24} className="text-accent animate-spin" />
                    <span className="ml-3 text-text-muted text-sm">Carregando certificados...</span>
                </div>
            ) : (
                /* List */
                <div className="space-y-3">
                    {filtered.map((cert) => (
                        <div
                            key={cert.id}
                            className="flex items-center gap-4 p-4 rounded-xl bg-bg-card border border-border hover:border-accent/10 transition-all group"
                        >
                            {cert.image_url ? (
                                <img
                                    src={cert.image_url}
                                    alt={cert.name}
                                    className="w-12 h-12 rounded-lg object-cover border border-border/50 flex-shrink-0"
                                />
                            ) : (
                                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <Award size={20} className="text-accent" />
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                    <p className="text-sm text-text-primary font-medium truncate">{cert.name}</p>
                                    <span className={`px-2 py-0.5 text-[10px] font-mono rounded border ${categoryColors[cert.category] || categoryColors.course}`}>
                                        {categoryLabels[cert.category] || cert.category}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-[11px] text-text-muted">
                                    <span>{cert.institution}</span>
                                    <span className="flex items-center gap-1"><Calendar size={10} /> {formatDate(cert.completion_date)}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => openEdit(cert)} className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/5 transition-all"><Pencil size={14} /></button>
                                <button onClick={() => handleDelete(cert.id)} className="p-2 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-500/5 transition-all"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <div className="py-12 text-center text-text-muted text-sm">
                            {certs.length === 0 ? "Nenhum certificado cadastrado. Clique em \"Novo Certificado\" para começar!" : "Nenhum certificado encontrado."}
                        </div>
                    )}
                </div>
            )}

            {/* Modal Form */}
            {showForm && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-bg-secondary border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
                        <div className="flex items-center justify-between p-5 border-b border-border sticky top-0 bg-bg-secondary z-10">
                            <h2 className="font-display font-semibold text-lg text-text-primary">
                                {isNew ? "Novo Certificado" : "Editar Certificado"}
                            </h2>
                            <button onClick={closeForm} className="text-text-muted hover:text-text-primary p-1"><X size={18} /></button>
                        </div>

                        <div className="p-5 space-y-4">
                            {/* Image Upload */}
                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Imagem do Certificado</label>
                                <div
                                    onClick={() => fileInputRef.current?.click()}
                                    className="relative group border-2 border-dashed border-border rounded-xl overflow-hidden cursor-pointer hover:border-accent/40 transition-all duration-300"
                                >
                                    {imagePreview ? (
                                        <div className="relative h-36">
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <span className="text-white text-xs font-medium flex items-center gap-1.5"><Upload size={14} /> Trocar imagem</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="h-28 flex flex-col items-center justify-center gap-2 text-text-muted">
                                            <ImageIcon size={24} className="text-text-muted/40" />
                                            <span className="text-xs">Clique para selecionar uma imagem</span>
                                        </div>
                                    )}
                                </div>
                                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Nome do Curso *</label>
                                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex: Machine Learning Specialization" className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Instituição *</label>
                                <input type="text" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} placeholder="Ex: Stanford University / Coursera" className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-text-secondary text-xs font-medium mb-1.5">Data de Conclusão</label>
                                    <input type="date" value={form.completion_date} onChange={(e) => setForm({ ...form, completion_date: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                                </div>
                                <div>
                                    <label className="block text-text-secondary text-xs font-medium mb-1.5">Categoria</label>
                                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm">
                                        <option value="course">Curso</option>
                                        <option value="ai">IA</option>
                                        <option value="embedded">Embarcados</option>
                                        <option value="web">Web</option>
                                        <option value="hardware">Hardware</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">URL do PDF</label>
                                <input type="url" value={form.pdf_url} onChange={(e) => setForm({ ...form, pdf_url: e.target.value })} placeholder="https://..." className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 p-5 border-t border-border sticky bottom-0 bg-bg-secondary">
                            <button onClick={closeForm} className="px-5 py-2.5 rounded-lg border border-border text-text-secondary text-sm hover:bg-white/[0.03] transition-all">Cancelar</button>
                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all disabled:opacity-50 disabled:cursor-not-allowed min-w-[120px] justify-center"
                            >
                                {saving ? (
                                    <><Loader2 size={14} className="animate-spin" /> Salvando...</>
                                ) : (
                                    <><Save size={14} /> Salvar</>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
