"use client";
import { useState, useEffect, useRef } from "react";
import { Send, Loader2, PhoneOff } from "lucide-react";
import type { Message } from "@/types";

const types = [
    { id: "technical", label: "Technical", emoji: "💻", desc: "DSA, algorithms, system design, CS fundamentals", color: "var(--accent-cyan)" },
    { id: "hr", label: "HR Interview", emoji: "👔", desc: "Behavioral questions, career goals, situational judgment", color: "var(--accent-purple)" },
    { id: "mixed", label: "Mixed", emoji: "🎯", desc: "Combination of technical and HR questions", color: "var(--accent-green)" },
];

const experts = [
    { name: "Priya Sharma", role: "Senior Engineer at Google", rating: 4.9, available: true, emoji: "👩‍💻" },
    { name: "Rahul Verma", role: "Staff Engineer at Microsoft", rating: 4.8, available: false, emoji: "👨‍💼" },
    { name: "Ananya Singh", role: "Engineering Manager at Amazon", rating: 4.7, available: true, emoji: "👩‍🏫" },
    { name: "Kabir Mehta", role: "Principal Engineer at Flipkart", rating: 4.6, available: true, emoji: "👨‍💻" },
];

export default function InterviewPage() {
    const [state, setState] = useState<"setup" | "active" | "ended">("setup");
    const [type, setType] = useState("technical");
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [xp, setXp] = useState(0);
    const [showBooking, setShowBooking] = useState(false);
    const [bookingExpert, setBookingExpert] = useState<typeof experts[0] | null>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    const msgCount = useRef(0);

    useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

    const startInterview = async () => {
        setState("active");
        setLoading(true);
        const res = await fetch("/api/ai/interview", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ interviewType: type, messages: [], userMessage: null }),
        });
        const data = await res.json();
        setMessages([{ role: "assistant", content: data.response, timestamp: Date.now() }]);
        setLoading(false);
    };

    const send = async (end = false) => {
        if (!input.trim() && !end) return;
        const userMsg: Message = { role: "user", content: end ? "Please end the interview and give me feedback." : input, timestamp: Date.now() };
        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        setInput("");
        setLoading(true);
        msgCount.current++;

        const res = await fetch("/api/ai/interview", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ interviewType: type, messages: messages.map(m => ({ role: m.role, content: m.content })), userMessage: userMsg.content, save: end || msgCount.current >= 8 }),
        });
        const data = await res.json();
        setMessages(prev => [...prev, { role: "assistant", content: data.response, timestamp: Date.now() }]);
        if (data.xp) setXp(data.xp);
        if (data.ended || end) setState("ended");
        setLoading(false);
    };

    if (state === "setup") return (
        <div className="max-w-3xl space-y-8">
            <div>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "Inter, sans-serif" }}>Mock Interview</h2>
                <p style={{ color: "var(--text-secondary)" }} className="text-sm">Practice with an AI interviewer. Get scored feedback after 8 exchanges.</p>
            </div>
            <div className="grid gap-4">
                {types.map(t => (
                    <button key={t.id} onClick={() => setType(t.id)}
                        className="card text-left p-5 flex items-center gap-4"
                        style={{ borderColor: type === t.id ? t.color : undefined, boxShadow: type === t.id ? `0 0 0 1px ${t.color}` : undefined }}>
                        <span className="text-3xl">{t.emoji}</span>
                        <div>
                            <div className="font-bold" style={{ fontFamily: "Inter, sans-serif" }}>{t.label}</div>
                            <div className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>{t.desc}</div>
                        </div>
                    </button>
                ))}
            </div>
            <div className="card-static p-4 rounded-xl">
                <p className="text-sm font-semibold mb-2" style={{ color: "var(--text-secondary)" }}>📋 Pre-Interview Tips</p>
                <ul className="text-sm space-y-1" style={{ color: "var(--text-muted)" }}>
                    <li>• Type complete answers — the AI evaluates quality and depth</li>
                    <li>• Use the STAR method for behavioral questions (Situation, Task, Action, Result)</li>
                    <li>• Be specific with examples from your projects or experience</li>
                    <li>• The interview ends automatically after 8 exchanges</li>
                </ul>
            </div>
            <button onClick={startInterview} className="btn-primary px-8 py-3 text-base">Start Interview →</button>
        </div>
    );

    return (
        <div className="max-w-3xl space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden text-xl"
                        style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>🤖</div>
                    <div>
                        <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>AI Interviewer</div>
                        <div className="text-xs" style={{ color: "var(--accent-green)" }}>
                            {loading ? "Typing..." : state === "ended" ? "Interview ended" : "Online"}
                        </div>
                    </div>
                </div>
                {state === "active" && (
                    <button onClick={() => send(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                        style={{ background: "rgba(255,69,69,0.12)", border: "1px solid rgba(255,69,69,0.3)", color: "var(--accent-red)" }}>
                        <PhoneOff size={13} /> End Interview
                    </button>
                )}
            </div>

            {/* Chat */}
            <div className="card-static rounded-xl overflow-hidden flex flex-col" style={{ height: "calc(100vh - 320px)", minHeight: 400 }}>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                            {msg.role === "assistant" && (
                                <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm mr-2 flex-shrink-0 mt-1"
                                    style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>🤖</div>
                            )}
                            <div className="max-w-md px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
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
                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>🤖</div>
                            <div className="px-4 py-3 rounded-2xl" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                                <Loader2 size={16} className="animate-spin-slow" style={{ color: "var(--accent-cyan)" }} />
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>
                {state === "active" && (
                    <div className="p-4 border-t flex gap-2" style={{ borderColor: "var(--border)" }}>
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && !e.shiftKey && !loading && send()}
                            placeholder="Type your answer..."
                            disabled={loading}
                            className="flex-1 px-3 py-2.5 rounded-xl text-sm outline-none"
                            style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                        />
                        <button onClick={() => send()} disabled={loading || !input.trim()} className="btn-primary px-4 py-2.5">
                            <Send size={16} />
                        </button>
                    </div>
                )}
            </div>

            {state === "ended" && xp > 0 && (
                <div className="p-3 rounded-xl text-sm font-semibold text-center" style={{ background: "rgba(16,245,135,0.15)", color: "var(--accent-green)" }}>
                    🎉 Interview complete! +{xp} XP earned
                </div>
            )}

            {/* Expert Booking (UI only) */}
            <div className="card-static p-5 rounded-xl">
                <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-secondary)" }}>BOOK AN EXPERT SESSION</h3>
                <div className="grid grid-cols-2 gap-3">
                    {experts.map(exp => (
                        <div key={exp.name} className="card p-3 flex items-start gap-3">
                            <span className="text-2xl">{exp.emoji}</span>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>{exp.name}</div>
                                <div className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{exp.role}</div>
                                <div className="flex items-center justify-between mt-1.5">
                                    <span className="text-xs" style={{ color: "var(--accent-orange)" }}>★ {exp.rating}</span>
                                    <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: exp.available ? "rgba(16,245,135,0.15)" : "rgba(71,85,105,0.3)", color: exp.available ? "var(--accent-green)" : "var(--text-muted)" }}>
                                        {exp.available ? "Available" : "Busy"}
                                    </span>
                                </div>
                                <button onClick={() => { setBookingExpert(exp); setShowBooking(true); }}
                                    className="mt-2 w-full text-xs py-1.5 rounded-lg transition-colors"
                                    style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)", color: "var(--accent-cyan)" }}>
                                    Schedule
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Booking Modal */}
            {showBooking && bookingExpert && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)" }}
                    onClick={() => setShowBooking(false)}>
                    <div className="card-static p-6 rounded-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
                        <h3 className="text-lg font-bold mb-1" style={{ fontFamily: "Inter, sans-serif" }}>Book Session</h3>
                        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>with {bookingExpert.name}</p>
                        <div className="space-y-3 mb-4">
                            <input type="date" className="w-full px-3 py-2 rounded-lg text-sm" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
                            <select className="w-full px-3 py-2 rounded-lg text-sm" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" }}>
                                {["10:00 AM", "2:00 PM", "4:00 PM", "6:00 PM"].map(t => <option key={t}>{t}</option>)}
                            </select>
                        </div>
                        <button onClick={() => setShowBooking(false)} className="btn-primary w-full py-2.5">Confirm Booking ✓</button>
                    </div>
                </div>
            )}
        </div>
    );
}
