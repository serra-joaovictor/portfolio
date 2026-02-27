"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Pencil, Trash2, X, Save, Loader2, GripVertical } from "lucide-react";

interface Skill {
    id: string;
    name: string;
    icon: string;
    category: string;
    sort_order: number;
}

const categoryLabels: Record<string, string> = {
    hardware: "🔧 Hardware",
    software: "💻 Software",
    ai: "🧠 IA / Machine Learning",
    tools: "🛠️ Ferramentas",
};

const defaultCategories = ["hardware", "software", "ai", "tools"];

export default function AdminSkills() {
    const [skills, setSkills] = useState<Skill[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [isNew, setIsNew] = useState(false);
    const [activeCategory, setActiveCategory] = useState("all");

    const emptySkill: Skill = { id: "", name: "", icon: "⚡", category: "software", sort_order: 0 };
    const [form, setForm] = useState<Skill>(emptySkill);

    const fetchSkills = async () => {
        setLoading(true);
        const { data } = await supabase.from("skills").select("*").order("sort_order", { ascending: true });
        if (data) setSkills(data);
        setLoading(false);
    };

    useEffect(() => { fetchSkills(); }, []);

    const openNew = (category?: string) => {
        setForm({ ...emptySkill, category: category || "software", sort_order: skills.length + 1 });
        setIsNew(true);
        setShowForm(true);
    };

    const openEdit = (skill: Skill) => {
        setForm({ ...skill });
        setIsNew(false);
        setShowForm(true);
    };

    const closeForm = () => { setShowForm(false); setForm(emptySkill); };

    const handleSave = async () => {
        if (!form.name) return;
        setSaving(true);
        try {
            const payload = { name: form.name, icon: form.icon, category: form.category, sort_order: form.sort_order };
            if (isNew) {
                const { error } = await supabase.from("skills").insert([payload]);
                if (error) throw error;
            } else {
                const { error } = await supabase.from("skills").update(payload).eq("id", form.id);
                if (error) throw error;
            }
            await fetchSkills();
            closeForm();
        } catch (err: any) {
            alert(`Erro: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Excluir esta habilidade?")) return;
        await supabase.from("skills").delete().eq("id", id);
        setSkills(skills.filter((s) => s.id !== id));
    };

    const commonEmojis = ["⚡", "🔌", "🖥️", "📱", "🤖", "🧠", "🔧", "💻", "🐍", "⚛️", "🌐", "📊", "🗄️", "☁️", "🔒", "📡", "🎨", "🛠️", "📐", "🔬", "💡", "🔋", "📟", "🖨️", "🎮", "🏗️", "📈", "🧪", "🔗", "✨"];

    const filtered = activeCategory === "all" ? skills : skills.filter((s) => s.category === activeCategory);

    const groupedSkills: Record<string, Skill[]> = {};
    for (const skill of filtered) {
        if (!groupedSkills[skill.category]) groupedSkills[skill.category] = [];
        groupedSkills[skill.category].push(skill);
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="font-display font-bold text-2xl text-text-primary">Habilidades</h1>
                    <p className="text-text-muted text-sm mt-1">Gerencie suas habilidades e tecnologias ({skills.length} registros)</p>
                </div>
                <button onClick={() => openNew()} className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all duration-300">
                    <Plus size={16} /> Nova Habilidade
                </button>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
                <button onClick={() => setActiveCategory("all")} className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeCategory === "all" ? "bg-accent/10 text-accent border border-accent/20" : "text-text-muted hover:text-text-primary border border-border hover:border-border-hover"}`}>
                    Todas ({skills.length})
                </button>
                {defaultCategories.map((cat) => (
                    <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeCategory === cat ? "bg-accent/10 text-accent border border-accent/20" : "text-text-muted hover:text-text-primary border border-border hover:border-border-hover"}`}>
                        {categoryLabels[cat]} ({skills.filter((s) => s.category === cat).length})
                    </button>
                ))}
            </div>

            {/* Skills List */}
            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 size={24} className="text-accent animate-spin" />
                    <span className="ml-3 text-text-muted text-sm">Carregando habilidades...</span>
                </div>
            ) : (
                <div className="space-y-8">
                    {Object.entries(groupedSkills).map(([category, catSkills]) => (
                        <div key={category}>
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-display font-semibold text-sm text-text-secondary">{categoryLabels[category] || category}</h3>
                                <button onClick={() => openNew(category)} className="text-[10px] text-accent hover:text-accent-light transition-colors">+ Adicionar</button>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                                {catSkills.map((skill) => (
                                    <div key={skill.id} className="group flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-bg-card border border-border hover:border-accent/15 transition-all duration-300">
                                        <span className="text-lg flex-shrink-0">{skill.icon}</span>
                                        <span className="text-xs text-text-secondary font-medium truncate flex-1">{skill.name}</span>
                                        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => openEdit(skill)} className="p-1 text-text-muted hover:text-accent"><Pencil size={11} /></button>
                                            <button onClick={() => handleDelete(skill.id)} className="p-1 text-text-muted hover:text-red-400"><Trash2 size={11} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    {filtered.length === 0 && (
                        <div className="text-center py-12 text-text-muted text-sm">
                            {skills.length === 0 ? 'Nenhuma habilidade cadastrada. Clique em "Nova Habilidade"!' : "Nenhuma habilidade nesta categoria."}
                        </div>
                    )}
                </div>
            )}

            {/* Modal Form */}
            {showForm && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-bg-secondary border border-border rounded-2xl w-full max-w-md shadow-2xl">
                        <div className="flex items-center justify-between p-5 border-b border-border">
                            <h2 className="font-display font-semibold text-lg text-text-primary">
                                {isNew ? "Nova Habilidade" : "Editar Habilidade"}
                            </h2>
                            <button onClick={closeForm} className="text-text-muted hover:text-text-primary p-1"><X size={18} /></button>
                        </div>

                        <div className="p-5 space-y-5">
                            {/* Emoji Picker */}
                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-2">Ícone / Emoji</label>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-14 h-14 rounded-xl bg-bg-card border border-border flex items-center justify-center text-3xl">
                                        {form.icon}
                                    </div>
                                    <input
                                        type="text"
                                        value={form.icon}
                                        onChange={(e) => setForm({ ...form, icon: e.target.value })}
                                        placeholder="Emoji ou texto"
                                        className="flex-1 px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm"
                                    />
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {commonEmojis.map((emoji) => (
                                        <button
                                            key={emoji}
                                            type="button"
                                            onClick={() => setForm({ ...form, icon: emoji })}
                                            className={`w-9 h-9 rounded-lg text-sm flex items-center justify-center transition-all ${form.icon === emoji ? "bg-accent/10 border border-accent/30 scale-110" : "bg-bg-card border border-border hover:border-accent/20"}`}
                                        >
                                            {emoji}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Nome da Habilidade *</label>
                                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex: Python, React, Arduino..." className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm" />
                            </div>

                            <div>
                                <label className="block text-text-secondary text-xs font-medium mb-1.5">Categoria</label>
                                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg bg-bg-primary border border-border text-text-primary text-sm">
                                    {defaultCategories.map((cat) => (
                                        <option key={cat} value={cat}>{categoryLabels[cat]}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 p-5 border-t border-border">
                            <button onClick={closeForm} className="px-5 py-2.5 rounded-lg border border-border text-text-secondary text-sm hover:bg-white/[0.03] transition-all">Cancelar</button>
                            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-accent text-bg-primary font-semibold text-sm rounded-lg hover:bg-accent-light transition-all disabled:opacity-50 min-w-[100px] justify-center">
                                {saving ? <><Loader2 size={14} className="animate-spin" /> Salvando...</> : <><Save size={14} /> Salvar</>}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
