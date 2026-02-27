"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

interface Message {
    role: "user" | "assistant";
    content: string;
}

export default function AiHelper() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { role: "assistant", content: "Hi! I'm Forge, your AI assistant. How can I help you navigate SkillForge today?" }
    ]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setInput("");
        setMessages(prev => [...prev, { role: "user", content: userMsg }]);
        setIsLoading(true);

        try {
            const res = await fetch("/api/ai/helper", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: messages.slice(-5), // Keep context short
                    userMessage: userMsg
                })
            });
            const data = await res.json();
            if (data.response) {
                setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
            }
        } catch (error) {
            console.error("Helper error:", error);
            setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I'm having trouble connecting. How else can I help?" }]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-80 sm:w-96 h-[450px] bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden animate-fade-in-up">
                    {/* Header */}
                    <div className="p-4 border-b border-[var(--glass-border)] bg-gradient-to-r from-[var(--accent-cyan)]/10 to-[var(--accent-purple)]/10 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-purple)] flex items-center justify-center text-white shadow-lg">
                                <Sparkles size={16} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-[var(--text-primary)]">SkillForge Assistant</h3>
                                <div className="flex items-center gap-1">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                                    <span className="text-[10px] text-[var(--text-secondary)] font-medium uppercase tracking-wider">Online</span>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-[var(--text-secondary)]"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    {/* Messages */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.role === "user"
                                    ? "bg-[var(--accent-cyan)] text-white rounded-tr-none shadow-lg shadow-[var(--accent-cyan)]/10"
                                    : "bg-white/5 border border-[var(--glass-border)] text-[var(--text-primary)] rounded-tl-none"
                                    }`}>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white/5 border border-[var(--glass-border)] p-3 rounded-2xl rounded-tl-none">
                                    <div className="flex gap-1">
                                        <div className="w-1.5 h-1.5 bg-[var(--accent-cyan)] rounded-full animate-bounce"></div>
                                        <div className="w-1.5 h-1.5 bg-[var(--accent-cyan)] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                        <div className="w-1.5 h-1.5 bg-[var(--accent-cyan)] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-[var(--glass-border)] bg-black/20">
                        <div className="relative">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask about SkillForge..."
                                className="w-full bg-white/5 border border-[var(--glass-border)] rounded-xl py-2.5 pl-4 pr-12 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-cyan)]/50 transition-all font-medium"
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isLoading}
                                className="absolute right-2 top-1.5 p-1.5 bg-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/80 text-white rounded-lg transition-all disabled:opacity-50 disabled:grayscale"
                            >
                                <Send size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group ${isOpen
                    ? "bg-white text-slate-900 rotate-90"
                    : "bg-gradient-to-br from-[var(--accent-cyan)] to-[var(--accent-purple)] text-white"
                    }`}
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} className="group-hover:animate-float" />}

                {!isOpen && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-[var(--bg-primary)] rounded-full animate-pulse"></div>
                )}
            </button>
        </div>
    );
}
