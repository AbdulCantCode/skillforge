"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { getLargeTypingText } from "@/lib/questions";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { RefreshCw, RotateCcw, Clock } from "lucide-react";

type Mode = "words" | "sentences" | "code";
type Difficulty = "Easy" | "Medium" | "Hard";

export default function TypingPage() {
    const [duration, setDuration] = useState(30);
    const [mode, setMode] = useState<Mode>("words");
    const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
    const [text, setText] = useState("");
    const [typed, setTyped] = useState("");
    const [started, setStarted] = useState(false);
    const [finished, setFinished] = useState(false);
    const [timeLeft, setTimeLeft] = useState(30);
    const [wpm, setWpm] = useState(0);
    const [liveWpm, setLiveWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(100);
    const [wpmHistory, setWpmHistory] = useState<{ time: number; wpm: number }[]>([]);
    const [historyData, setHistoryData] = useState<{ wpm: number; date: string }[]>([]);
    const [xpEarned, setXpEarned] = useState(0);
    const [insights, setInsights] = useState("");
    const [analyzing, setAnalyzing] = useState(false);
    const [replenishing, setReplenishing] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const timeLeftRef = useRef(duration);
    const typedRef = useRef("");
    const startTime = useRef<number>(0);
    const timerRef = useRef<NodeJS.Timeout>();
    const wpmInterval = useRef<NodeJS.Timeout>();

    useEffect(() => {
        timeLeftRef.current = timeLeft;
    }, [timeLeft]);

    useEffect(() => {
        typedRef.current = typed;
    }, [typed]);

    const loadText = useCallback(() => {
        // Higher target length for longer tests
        const targetWords = duration >= 60 ? 200 : 100;
        const t = getLargeTypingText(mode, difficulty, targetWords);
        setText(t.text);
        setTyped("");
        setStarted(false);
        setFinished(false);
        setTimeLeft(duration);
        setLiveWpm(0);
        setAccuracy(100);
        setWpmHistory([]);
        setInsights("");
        clearInterval(timerRef.current);
        clearInterval(wpmInterval.current);
        setTimeout(() => inputRef.current?.focus(), 50);
    }, [mode, difficulty, duration]);

    useEffect(() => { loadText(); }, [loadText]);

    const replenishText = async () => {
        if (replenishing) return;
        setReplenishing(true);
        try {
            const res = await fetch("/api/ai/helper", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: [],
                    userMessage: `Generate a new single paragraph (approx 40 words) for a typing test in "${mode}" mode with "${difficulty}" difficulty. Return ONLY the plain text paragraph, no introduction or quotes.`
                }),
            });
            const data = await res.json();
            if (data.response) {
                const newPara = data.response.replace(/^["']|["']$/g, "").trim();
                setText(prev => prev + " " + newPara);
            }
        } catch { /* silent */ }
        setReplenishing(false);
    };

    const calcWpm = useCallback((typedText: string) => {
        const elapsedMinutes = (Date.now() - startTime.current) / 60000;
        if (elapsedMinutes <= 0) return 0;
        // Standard WPM: (characters / 5) / minutes
        const standardWords = typedText.length / 5;
        return Math.round(standardWords / elapsedMinutes);
    }, []);

    const calcAccuracy = (typedText: string, targetText: string) => {
        if (!typedText) return 100;
        let errors = 0;
        const len = typedText.length;
        for (let i = 0; i < len; i++) {
            if (typedText[i] !== targetText[i]) errors++;
        }
        const acc = ((len - errors) / len) * 100;
        return Math.round(acc);
    };

    const fetchInsights = async (finalWpm: number, finalAcc: number, mode: string) => {
        setAnalyzing(true);
        try {
            const res = await fetch("/api/ai/helper", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: `I just finished a typing test. Mode: ${mode}, WPM: ${finalWpm}, Accuracy: ${finalAcc}%. Give me a very short (2 sentence) professional insight on my performance and how to improve. Start with "Skill Insight:"`
                }),
            });
            const data = await res.json();
            setInsights(data.response || "");
        } catch { /* silent */ }
        setAnalyzing(false);
    };

    const finish = useCallback(async (finalTyped: string, totalSeconds: number) => {
        clearInterval(timerRef.current);
        clearInterval(wpmInterval.current);

        const acc = calcAccuracy(finalTyped, text);
        // Standard WPM at finish
        const finalWpm = Math.round((finalTyped.length / 5) / (totalSeconds / 60));

        setWpm(finalWpm);
        setAccuracy(acc);
        setFinished(true);

        // Trigger AI Insights
        fetchInsights(finalWpm, acc, mode);

        try {
            const r = await fetch("/api/typing/save", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ wpm: finalWpm, accuracy: acc, duration: totalSeconds, mode }),
            });
            const d = await r.json();
            if (d.xp) setXpEarned(d.xp);
        } catch { /* silent */ }

        try {
            const r2 = await fetch("/api/progress");
            const d2 = await r2.json();
            if (d2.typingHistory) setHistoryData(d2.typingHistory.map((h: { wpm: number; date: Date | null }) => ({ wpm: h.wpm, date: new Date(h.date ?? Date.now()).toLocaleDateString() })));
        } catch { /* silent */ }
    }, [text, mode]);

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        if (!started) {
            setStarted(true);
            startTime.current = Date.now();
            timerRef.current = setInterval(() => {
                setTimeLeft(t => {
                    if (t <= 1) {
                        // Force finish on timeout
                        finish(typedRef.current, duration);
                        return 0;
                    }
                    return t - 1;
                });
            }, 1000);
            wpmInterval.current = setInterval(() => {
                setWpmHistory(prev => [...prev, { time: duration - timeLeftRef.current, wpm: calcWpm(typedRef.current) }]);
            }, 2000);
        }

        if (timeLeft <= 0) return;

        // Infinite replenishment: get more text when 100 chars from end (was 50)
        if (text.length - val.length < 100) {
            replenishText();
        }

        setTyped(val);
        setAccuracy(calcAccuracy(val, text));
        setLiveWpm(calcWpm(val));
    };

    const renderText = () => text.split("").map((char, i) => {
        let cls = "typing-char";
        if (i < typed.length) cls += typed[i] === char ? " correct" : " wrong";
        else if (i === typed.length) cls += " current";
        return <span key={i} className={cls}>{char}</span>;
    });

    if (finished) return (
        <div className="max-w-2xl space-y-6">
            <div className="card-static p-8 rounded-xl text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-purple)]" />
                <div className="text-7xl font-black gradient-text mb-2 animate-pulse-slow" style={{ fontFamily: "Inter, sans-serif" }}>{wpm}</div>
                <div className="text-sm font-bold tracking-[0.3em] uppercase opacity-50 mb-1" style={{ color: "var(--text-secondary)" }}>Words Per Minute</div>
                <div className="text-2xl font-black mb-4 text-[var(--text-primary)]">{accuracy}% accuracy</div>

                <div className="flex flex-col items-center gap-3">
                    {xpEarned > 0 && (
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-sm font-bold shadow-lg" style={{ background: "rgba(16,245,135,0.1)", color: "var(--accent-green)", border: "1px solid rgba(16,245,135,0.2)" }}>
                            <span className="w-2 h-2 rounded-full bg-[var(--accent-green)] animate-ping" />
                            +{xpEarned} XP EARNED
                        </div>
                    )}

                    {analyzing ? (
                        <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-muted)] animate-pulse">
                            <RefreshCw size={12} className="animate-spin" />
                            GENERATING AI SKILL INSIGHTS...
                        </div>
                    ) : insights && (
                        <div className="mt-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 text-left">
                            <div className="flex items-center gap-2 mb-2">
                                <RotateCcw size={14} className="text-[var(--accent-cyan)]" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent-cyan)]">Forge Analysis</span>
                            </div>
                            <p className="text-sm leading-relaxed text-[var(--text-secondary)] italic">
                                &quot;{insights.replace("Skill Insight:", "").trim()}&quot;
                            </p>
                        </div>
                    )}
                </div>
            </div>
            {wpmHistory.length > 2 && (
                <div className="card-static p-5 rounded-xl">
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>WPM OVER TIME</h3>
                    <ResponsiveContainer width="100%" height={160}>
                        <LineChart data={wpmHistory}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.05)" />
                            <XAxis dataKey="time" tick={{ fill: "var(--text-muted)", fontSize: 10 }} tickFormatter={v => `${v}s`} />
                            <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                            <Tooltip contentStyle={{ background: "var(--card-bg)", border: "1px solid var(--border)" }} />
                            <Line type="monotone" dataKey="wpm" stroke="var(--accent-cyan)" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
            {historyData.length > 1 && (
                <div className="card-static p-5 rounded-xl">
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>MY HISTORY</h3>
                    <ResponsiveContainer width="100%" height={120}>
                        <LineChart data={historyData}>
                            <XAxis dataKey="date" tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                            <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                            <Tooltip contentStyle={{ background: "var(--card-bg)", border: "1px solid var(--border)" }} />
                            <Line type="monotone" dataKey="wpm" stroke="var(--accent-green)" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
            <div className="flex gap-3">
                <button onClick={loadText} className="btn-primary px-5 py-2 flex items-center gap-2"><RefreshCw size={14} /> New Test</button>
            </div>
        </div>
    );

    return (
        <div className="max-w-3xl space-y-5">
            {/* Settings */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Duration */}
                <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                    {[15, 30, 60, 120].map(d => (
                        <button key={d} onClick={() => { setDuration(d); setTimeLeft(d); }} disabled={started}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                            style={{ background: duration === d ? "rgba(0,212,255,0.2)" : "transparent", color: duration === d ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                            {d < 60 ? `${d}s` : `${d / 60}m`}
                        </button>
                    ))}
                </div>
                <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                    {(["words", "sentences", "code"] as Mode[]).map(m => (
                        <button key={m} onClick={() => setMode(m)} disabled={started}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors"
                            style={{ background: mode === m ? "rgba(0,212,255,0.2)" : "transparent", color: mode === m ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                            {m}
                        </button>
                    ))}
                </div>
                <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--card-bg)", border: "1px solid var(--border)" }}>
                    {(["Easy", "Medium", "Hard"] as Difficulty[]).map(d => (
                        <button key={d} onClick={() => setDifficulty(d)} disabled={started}
                            className="px-3 py-1.5 rounded-md text-xs font-semibold transition-colors"
                            style={{ background: difficulty === d ? "rgba(0,212,255,0.2)" : "transparent", color: difficulty === d ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                            {d}
                        </button>
                    ))}
                </div>
            </div>

            {/* Live Stats */}
            <div className="flex items-center gap-6 px-1">
                <div className="flex items-center gap-1.5">
                    <Clock size={14} style={{ color: started && timeLeft < 10 ? "var(--accent-red)" : "var(--text-muted)" }} />
                    <span className="font-mono font-bold text-xl" style={{ color: started && timeLeft < 10 ? "var(--accent-red)" : "var(--text-primary)" }}>{timeLeft}s</span>
                </div>
                <div><span className="font-mono font-bold text-xl" style={{ color: "var(--accent-cyan)" }}>{liveWpm}</span> <span className="text-xs" style={{ color: "var(--text-muted)" }}>WPM</span></div>
                <div><span className="font-mono font-bold text-xl" style={{ color: "var(--accent-green)" }}>{accuracy}%</span> <span className="text-xs" style={{ color: "var(--text-muted)" }}>ACC</span></div>
            </div>

            {/* Typing Area */}
            <div className="card-static p-6 rounded-xl cursor-text" onClick={() => inputRef.current?.focus()}>
                <div className="text-xl leading-9 font-mono select-none" style={{ lineHeight: "2.5rem" }}>
                    {renderText()}
                </div>
            </div>

            <input
                ref={inputRef}
                value={typed}
                onChange={handleInput}
                className="sr-only"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
            />

            {!started && (
                <p className="text-center text-sm" style={{ color: "var(--text-muted)" }}>
                    Click the text area and start typing to begin
                </p>
            )}
            <div className="flex gap-2">
                <button onClick={loadText} className="btn-secondary flex items-center gap-2 px-4 py-2 text-sm"><RotateCcw size={14} /> Reset</button>
            </div>
        </div>
    );
}
