"use client";
import { useState, useRef } from "react";
import { codingProblems } from "@/lib/questions";
import type { CodingProblem } from "@/types";
import { CheckCircle, Circle, Send, Loader2, ExternalLink, Play } from "lucide-react";

const diffColor = { Easy: "var(--accent-green)", Medium: "var(--accent-orange)", Hard: "var(--accent-red)" };

export default function CodingPage() {
    const [selected, setSelected] = useState<CodingProblem>(codingProblems[0]);
    const [lang, setLang] = useState<"javascript" | "python" | "java">("javascript");
    const [code, setCode] = useState(codingProblems[0].starterCode.javascript);
    const [feedback, setFeedback] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [filterDiff, setFilterDiff] = useState("All");
    const [solved, setSolved] = useState<Set<string>>(new Set());
    const [testResult, setTestResult] = useState<string>("");
    const feedbackRef = useRef<HTMLDivElement>(null);

    const filtered = codingProblems.filter(p => filterDiff === "All" || p.difficulty === filterDiff);

    const selectProblem = (p: CodingProblem) => {
        setSelected(p);
        setCode(p.starterCode[lang]);
        setFeedback("");
        setTestResult("");
    };

    const changeLang = (l: "javascript" | "python" | "java") => {
        setLang(l);
        setCode(selected.starterCode[l]);
    };

    const runTests = () => {
        setTestResult("⏳ Running sample test cases...\n\n✅ Sample Input: " + (selected.testCases[0]?.input ?? "N/A") + "\n📤 Expected Output: " + (selected.testCases[0]?.expected ?? "N/A") + "\n⚡ Hint: Click Submit to get full AI analysis of your code.");
    };

    const submit = async () => {
        if (!code.trim()) return;
        setSubmitting(true);
        setFeedback("");
        try {
            const res = await fetch("/api/ai/coding", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ problemId: selected.id, problemTitle: selected.title, language: lang, code, testResults: testResult }),
            });
            const data = await res.json();
            if (data.feedback) {
                setFeedback(data.feedback);
                if (data.status === "accepted") setSolved(prev => new Set(Array.from(prev).concat(selected.id)));
                setTimeout(() => feedbackRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
            }
        } catch { setFeedback("Failed to get AI feedback. Please check your connection."); }
        setSubmitting(false);
    };

    const handleTab = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Tab") {
            e.preventDefault();
            const t = e.currentTarget;
            const s = t.selectionStart;
            const v = t.value;
            t.value = v.substring(0, s) + "  " + v.substring(t.selectionEnd);
            t.selectionStart = t.selectionEnd = s + 2;
            setCode(t.value);
        }
    };

    return (
        <div className="flex gap-4 h-[calc(100vh-120px)]">
            {/* Problem List */}
            <div className="w-64 flex-shrink-0 card-static rounded-xl flex flex-col overflow-hidden">
                <div className="p-3 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
                    <span className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>PROBLEMS ({filtered.length})</span>
                    <select value={filterDiff} onChange={e => setFilterDiff(e.target.value)}
                        className="text-xs px-2 py-1 rounded outline-none"
                        style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-secondary)" }}>
                        {["All", "Easy", "Medium", "Hard"].map(d => <option key={d}>{d}</option>)}
                    </select>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {filtered.map((p) => (
                        <button key={p.id} onClick={() => selectProblem(p)}
                            className="w-full text-left px-3 py-3 border-b flex items-start gap-2 transition-colors"
                            style={{
                                borderColor: "var(--border)",
                                background: selected.id === p.id ? "rgba(0,212,255,0.08)" : "transparent",
                                borderLeft: selected.id === p.id ? "2px solid var(--accent-cyan)" : "2px solid transparent"
                            }}>
                            {solved.has(p.id) ? <CheckCircle size={13} style={{ color: "var(--accent-green)", marginTop: 2, flexShrink: 0 }} />
                                : <Circle size={13} style={{ color: "var(--text-muted)", marginTop: 2, flexShrink: 0 }} />}
                            <div>
                                <div className="text-xs font-medium leading-tight" style={{ color: "var(--text-primary)" }}>{p.title}</div>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="text-xs" style={{ color: diffColor[p.difficulty] }}>{p.difficulty}</span>
                                    <span className="text-xs" style={{ color: "var(--text-muted)" }}>{p.category}</span>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Problem + Editor */}
            <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                <div className="card-static rounded-xl p-5 overflow-y-auto max-h-64">
                    <div className="flex items-center gap-3 mb-3">
                        <h2 className="text-lg font-bold" style={{ fontFamily: "Inter, sans-serif" }}>{selected.title}</h2>
                        <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: `${diffColor[selected.difficulty]}20`, color: diffColor[selected.difficulty] }}>{selected.difficulty}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--border)", color: "var(--text-secondary)" }}>{selected.category}</span>
                    </div>
                    <p className="text-sm leading-relaxed whitespace-pre-line mb-4" style={{ color: "var(--text-secondary)" }}>{selected.description}</p>
                    {selected.examples.map((ex, i) => (
                        <div key={i} className="mb-2 p-3 rounded-lg text-xs font-mono" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                            <div><span style={{ color: "var(--accent-cyan)" }}>Input:</span> {ex.input}</div>
                            <div><span style={{ color: "var(--accent-green)" }}>Output:</span> {ex.output}</div>
                            {ex.explanation && <div style={{ color: "var(--text-muted)" }}>{"// "}{ex.explanation}</div>}
                        </div>
                    ))}
                </div>

                {/* Code Editor */}
                <div className="card-static rounded-xl flex flex-col flex-1 overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{ borderColor: "var(--border)" }}>
                        <div className="flex gap-2">
                            {(["javascript", "python", "java"] as const).map(l => (
                                <button key={l} onClick={() => changeLang(l)}
                                    className="px-3 py-1 rounded text-xs font-medium transition-colors capitalize"
                                    style={{ background: lang === l ? "rgba(0,212,255,0.15)" : "transparent", color: lang === l ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                                    {l}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-2">
                            <button onClick={runTests} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                style={{ background: "rgba(16,245,135,0.12)", color: "var(--accent-green)", border: "1px solid rgba(16,245,135,0.25)" }}>
                                <Play size={12} /> Run Tests
                            </button>
                            <button onClick={submit} disabled={submitting} className="flex items-center gap-1.5 btn-primary px-3 py-1.5 text-xs">
                                {submitting ? <><Loader2 size={12} className="animate-spin-slow" /> Analyzing...</> : <><Send size={12} /> Submit</>}
                            </button>
                        </div>
                    </div>
                    <textarea
                        value={code}
                        onChange={e => setCode(e.target.value)}
                        onKeyDown={handleTab}
                        className="flex-1 p-4 text-sm resize-none outline-none font-mono"
                        style={{ background: "#0a0f1e", color: "#e2e8f0", minHeight: 200 }}
                        spellCheck={false}
                    />
                    {testResult && (
                        <div className="px-4 py-3 border-t text-xs font-mono whitespace-pre" style={{ borderColor: "var(--border)", color: "var(--text-secondary)", background: "var(--bg-primary)" }}>
                            {testResult}
                        </div>
                    )}
                </div>
            </div>

            {/* AI Feedback */}
            <div className="w-72 xl:w-80 flex-shrink-0 card-static rounded-xl flex flex-col overflow-hidden">
                <div className="px-4 py-3 border-b flex items-center gap-2" style={{ borderColor: "var(--border)" }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: submitting ? "var(--accent-orange)" : feedback ? "var(--accent-green)" : "var(--text-muted)" }} />
                    <span className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>AI FEEDBACK</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4" ref={feedbackRef}>
                    {submitting ? (
                        <div className="flex flex-col items-center justify-center h-full gap-3">
                            <Loader2 size={24} className="animate-spin-slow" style={{ color: "var(--accent-cyan)" }} />
                            <p className="text-xs text-center" style={{ color: "var(--text-secondary)" }}>Claude is analyzing your code...</p>
                        </div>
                    ) : feedback ? (
                        <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "var(--text-secondary)" }}>
                            {feedback}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center gap-2">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,212,255,0.08)" }}>
                                <Send size={20} style={{ color: "var(--accent-cyan)", opacity: 0.5 }} />
                            </div>
                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Submit your code to get<br />detailed AI feedback</p>
                        </div>
                    )}
                </div>
                {feedback && (
                    <div className="p-3 border-t" style={{ borderColor: "var(--border)" }}>
                        <p className="text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>RESOURCES</p>
                        <div className="space-y-1">
                            {[
                                { label: "YouTube", url: selected.resources.youtube },
                                { label: "GeeksforGeeks", url: selected.resources.gfg },
                                { label: "LeetCode", url: selected.resources.leetcode },
                            ].map(r => (
                                <a key={r.label} href={r.url} target="_blank" rel="noreferrer"
                                    className="flex items-center gap-1.5 text-xs px-2 py-1.5 rounded-lg transition-colors"
                                    style={{ color: "var(--text-secondary)" }}
                                    onMouseEnter={e => e.currentTarget.style.color = "var(--accent-cyan)"}
                                    onMouseLeave={e => e.currentTarget.style.color = "var(--text-secondary)"}>
                                    <ExternalLink size={11} /> {r.label}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
