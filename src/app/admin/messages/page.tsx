"use client";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Mail, Trash2, Clock, User, Loader2 } from "lucide-react";

interface Message {
    id: string;
    name: string;
    email: string;
    message: string;
    read: boolean;
    created_at: string;
}

export default function AdminMessages() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState<Message | null>(null);

    const fetchMessages = async () => {
        setLoading(true);
        const { data } = await supabase
            .from("messages")
            .select("*")
            .order("created_at", { ascending: false });
        if (data) setMessages(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Excluir esta mensagem?")) return;
        await supabase.from("messages").delete().eq("id", id);
        setMessages(messages.filter((m) => m.id !== id));
        if (selected?.id === id) setSelected(null);
    };

    const handleSelect = async (msg: Message) => {
        setSelected(msg);
        if (!msg.read) {
            await supabase.from("messages").update({ read: true }).eq("id", msg.id);
            setMessages(messages.map((m) => (m.id === msg.id ? { ...m, read: true } : m)));
        }
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    };

    const unreadCount = messages.filter((m) => !m.read).length;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-display font-bold text-2xl text-text-primary">Mensagens</h1>
                <p className="text-text-muted text-sm mt-1">
                    {messages.length} mensagens recebidas {unreadCount > 0 && `(${unreadCount} não lidas)`}
                </p>
            </div>

            {loading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 size={24} className="text-accent animate-spin" />
                    <span className="ml-3 text-text-muted text-sm">Carregando mensagens...</span>
                </div>
            ) : messages.length === 0 ? (
                <div className="text-center py-20">
                    <Mail size={40} className="text-text-muted/20 mx-auto mb-4" />
                    <p className="text-text-muted text-sm">Nenhuma mensagem recebida ainda.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-5 gap-6">
                    {/* Message List */}
                    <div className="md:col-span-2 space-y-2 max-h-[70vh] overflow-y-auto pr-1">
                        {messages.map((msg) => (
                            <button
                                key={msg.id}
                                onClick={() => handleSelect(msg)}
                                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${selected?.id === msg.id
                                        ? "bg-accent/5 border-accent/20"
                                        : "bg-bg-card border-border hover:border-accent/10"
                                    } ${!msg.read ? "border-l-2 border-l-accent" : ""}`}
                            >
                                <div className="flex items-start justify-between gap-2 mb-1.5">
                                    <p className={`text-sm truncate ${!msg.read ? "text-text-primary font-semibold" : "text-text-secondary"}`}>
                                        {msg.name}
                                    </p>
                                    <button onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }} className="p-1 text-text-muted/30 hover:text-red-400 transition-colors flex-shrink-0">
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                                <p className="text-text-muted text-xs truncate mb-1.5">{msg.message}</p>
                                <p className="text-text-muted/50 text-[10px] flex items-center gap-1">
                                    <Clock size={9} /> {formatDate(msg.created_at)}
                                </p>
                            </button>
                        ))}
                    </div>

                    {/* Message Detail */}
                    <div className="md:col-span-3">
                        {selected ? (
                            <div className="p-6 rounded-xl bg-bg-card border border-border space-y-5">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="font-display font-semibold text-lg text-text-primary">{selected.name}</h3>
                                        <a href={`mailto:${selected.email}`} className="text-accent text-xs hover:underline">{selected.email}</a>
                                    </div>
                                    <p className="text-text-muted/50 text-[10px] flex items-center gap-1">
                                        <Clock size={9} /> {formatDate(selected.created_at)}
                                    </p>
                                </div>
                                <div className="border-t border-border pt-5">
                                    <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                                </div>
                                <div className="flex gap-3 pt-2">
                                    <a href={`mailto:${selected.email}`} className="flex items-center gap-2 px-4 py-2.5 bg-accent text-bg-primary text-xs font-semibold rounded-lg hover:bg-accent-light transition-all">
                                        <Mail size={13} /> Responder por Email
                                    </a>
                                    <button onClick={() => handleDelete(selected.id)} className="flex items-center gap-2 px-4 py-2.5 border border-border text-text-muted text-xs rounded-lg hover:text-red-400 hover:border-red-500/20 transition-all">
                                        <Trash2 size={13} /> Excluir
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center py-20 rounded-xl bg-bg-card border border-border">
                                <div className="text-center">
                                    <Mail size={32} className="text-text-muted/15 mx-auto mb-3" />
                                    <p className="text-text-muted text-sm">Selecione uma mensagem para ler</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
