"use client";
import { useState, useEffect, useRef } from "react";
import type { Message } from "@/types";
import { Send, Volume2, Mic, Square } from "lucide-react";

const pronunciations = [
    { word: "Algorithm", phonetic: "/ˈæl.ɡə.rɪ.ðəm/", category: "Technical" },
    { word: "Cache", phonetic: "/kæʃ/", category: "Technical" },
    { word: "Deprecate", phonetic: "/ˈdep.rɪ.keɪt/", category: "Technical" },
    { word: "Iterate", phonetic: "/ˈɪt.ər.eɪt/", category: "Technical" },
    { word: "Paradigm", phonetic: "/ˈpær.ə.daɪm/", category: "Technical" },
    { word: "Interrgy", phonetic: "/ˈsɪn.ər.dʒi/", category: "Business" },
    { word: "Entrepreneur", phonetic: "/ˌɒn.trə.prəˈnɜːr/", category: "Business" },
    { word: "Hierarchy", phonetic: "/ˈhaɪ.ə.rɑː.ki/", category: "Business" },
    { word: "Colleague", phonetic: "/ˈkɒl.iːɡ/", category: "Business" },
    { word: "Particularly", phonetic: "/pəˈtɪk.jə.lər.li/", category: "Everyday" },
    { word: "Mischievous", phonetic: "/ˈmɪs.tʃɪ.vəs/", category: "Everyday" },
    { word: "February", phonetic: "/ˈfeb.ruː.er.i/", category: "Everyday" },
];

const sentences = [
    "Good morning! I would like to discuss the project timeline.",
    "I have 3 years of experience in software development.",
    "Could you please elaborate on that point?",
    "I believe my skills align well with this role.",
    "I am passionate about solving complex problems.",
];

export default function CommunicationPage() {
    const [tab, setTab] = useState<"chat" | "pronunciation" | "voice">("chat");
    const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: "Hello! I'm your English communication coach. 😊 Let's practice together! Feel free to talk about anything — your career goals, a project you worked on, or ask me any question. I'll help you communicate more professionally and naturally. How are you today?", timestamp: Date.now() }]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [recording, setRecording] = useState(false);
    const [audioUrl, setAudioUrl] = useState<string | null>(null);
    const [selectedSentence, setSelectedSentence] = useState(0);
    const bottomRef = useRef<HTMLDivElement>(null);
    const mediaRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const userMsgCount = useRef(0);

    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    const send = async () => {
        if (!input.trim() || loading) return;
        const userMsg: Message = { role: "user", content: input, timestamp: Date.now() };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);
        userMsgCount.current++;
        const awardXp = userMsgCount.current === 5;
        try {
            const res = await fetch("/api/ai/communication", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: messages.map(m => ({ role: m.role, content: m.content })), userMessage: input, awardXp }),
            });
            const data = await res.json();
            setMessages(prev => [...prev, { role: "assistant", content: data.response, timestamp: Date.now() }]);
        } catch {
            setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I'm having connection issues. Let's continue practice — tell me about a challenging project you worked on!", timestamp: Date.now() }]);
        }
        setLoading(false);
    };

    const speakWord = (word: string) => {
        const u = new SpeechSynthesisUtterance(word);
        u.lang = "en-US";
        u.rate = 0.8;
        speechSynthesis.speak(u);
    };

    const toggleRecording = async () => {
        if (recording) {
            mediaRef.current?.stop();
            setRecording(false);
            return;
        }
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            chunksRef.current = [];
            const mr = new MediaRecorder(stream);
            mr.ondataavailable = e => chunksRef.current.push(e.data);
            mr.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: "audio/webm" });
                const url = URL.createObjectURL(blob);
                setAudioUrl(url);
                stream.getTracks().forEach(t => t.stop());
            };
            mr.start();
            mediaRef.current = mr;
            setRecording(true);
            setAudioUrl(null);
        } catch { alert("Microphone permission denied."); }
    };

    const tabs = [
        { id: "chat", label: "AI Conversation" },
        { id: "pronunciation", label: "Pronunciation Guide" },
        { id: "voice", label: "Voice Practice" },
    ] as const;

    return (
        <div className="max-w-3xl space-y-5">
            <div className="flex gap-1 p-1 rounded-xl" style={{ background: "var(--card-bg)", border: "1px solid var(--border)", display: "inline-flex" }}>
                {tabs.map(t => (
                    <button key={t.id} onClick={() => setTab(t.id)}
                        className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        style={{ background: tab === t.id ? "rgba(0,212,255,0.15)" : "transparent", color: tab === t.id ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                        {t.label}
                    </button>
                ))}
            </div>

            {tab === "chat" && (
                <div className="card-static rounded-xl overflow-hidden flex flex-col" style={{ height: "calc(100vh - 240px)", minHeight: 500 }}>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                {msg.role === "assistant" && (
                                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm mr-2 flex-shrink-0 mt-1"
                                        style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>🎓</div>
                                )}
                                <div className="max-w-lg px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
                                    style={{
                                        background: msg.role === "user" ? "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))" : "var(--card-bg)",
                                        border: msg.role === "assistant" ? "1px solid var(--border)" : "none",
                                        color: "var(--text-primary)",
                                        borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px"
                                    }}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>🎓</div>
                                <div className="px-4 py-3 rounded-2xl" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                                    <div className="flex gap-1">{[0, 1, 2].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--accent-cyan)", animationDelay: `${i * 0.2}s` }} />)}</div>
                                </div>
                            </div>
                        )}
                        <div ref={bottomRef} />
                    </div>
                    <div className="p-4 border-t flex gap-2" style={{ borderColor: "var(--border)" }}>
                        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.shiftKey && send()}
                            placeholder="Type your message..." disabled={loading}
                            className="flex-1 px-3 py-2.5 rounded-xl text-sm outline-none"
                            style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
                        <button onClick={send} disabled={loading || !input.trim()} className="btn-primary px-4 py-2.5">
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}

            {tab === "pronunciation" && (
                <div className="space-y-4">
                    <div className="grid gap-3">
                        {["Technical", "Business", "Everyday"].map(cat => (
                            <div key={cat} className="card-static p-4 rounded-xl">
                                <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>{cat.toUpperCase()}</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {pronunciations.filter(p => p.category === cat).map(p => (
                                        <div key={p.word} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                                            <div>
                                                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{p.word}</div>
                                                <div className="text-xs font-mono" style={{ color: "var(--accent-cyan)" }}>{p.phonetic}</div>
                                            </div>
                                            <button onClick={() => speakWord(p.word)} className="p-1.5 rounded-lg transition-colors hover:opacity-80"
                                                style={{ background: "rgba(0,212,255,0.1)", color: "var(--accent-cyan)" }}>
                                                <Volume2 size={14} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {tab === "voice" && (
                <div className="space-y-5">
                    <div className="card-static p-5 rounded-xl">
                        <h3 className="text-base font-semibold mb-3" style={{ fontFamily: "Inter, sans-serif" }}>Practice Sentences</h3>
                        <div className="space-y-2 mb-5">
                            {sentences.map((s, i) => (
                                <button key={i} onClick={() => setSelectedSentence(i)}
                                    className="w-full text-left p-3 rounded-lg text-sm transition-colors"
                                    style={{ background: selectedSentence === i ? "rgba(0,212,255,0.1)" : "var(--bg-primary)", border: `1px solid ${selectedSentence === i ? "rgba(0,212,255,0.3)" : "var(--border)"}`, color: "var(--text-primary)" }}>
                                    {s}
                                </button>
                            ))}
                        </div>
                        <div className="p-4 rounded-xl text-center" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                            <p className="text-base font-medium mb-4" style={{ color: "var(--text-primary)" }}>{sentences[selectedSentence]}</p>
                            <div className="flex items-center justify-center gap-3">
                                <button onClick={() => speakWord(sentences[selectedSentence])}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
                                    style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)", color: "var(--accent-cyan)" }}>
                                    <Volume2 size={14} /> Listen
                                </button>
                                <button onClick={toggleRecording}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${recording ? "animate-record" : ""}`}
                                    style={{ background: recording ? "rgba(255,69,69,0.15)" : "rgba(16,245,135,0.1)", border: `1px solid ${recording ? "rgba(255,69,69,0.3)" : "rgba(16,245,135,0.2)"}`, color: recording ? "var(--accent-red)" : "var(--accent-green)" }}>
                                    {recording ? <><Square size={14} /> Stop</> : <><Mic size={14} /> Record</>}
                                </button>
                            </div>
                            {audioUrl && (
                                <div className="mt-4">
                                    <p className="text-xs mb-2" style={{ color: "var(--text-secondary)" }}>Your recording:</p>
                                    <audio src={audioUrl} controls className="w-full h-8" />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="card-static p-4 rounded-xl">
                        <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>TIPS FOR BETTER PRONUNCIATION</h3>
                        <ul className="text-sm space-y-1.5" style={{ color: "var(--text-muted)" }}>
                            <li>• Speak slowly and clearly — pace yourself at 120-150 words per minute</li>
                            <li>• Stress the right syllables — listen to the pronunciation guide above</li>
                            <li>• Record yourself and compare with the model pronunciation</li>
                            <li>• Practice tongue twisters to improve articulation</li>
                        </ul>
                    </div>
                </div>
            )}
        </div>
    );
}
