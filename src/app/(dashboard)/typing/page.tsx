"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { getRandomTypingText } from "@/lib/questions";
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
    const inputRef = useRef<HTMLInputElement>(null);
    const startTime = useRef<number>(0);
    const timerRef = useRef<NodeJS.Timeout>();
    const wpmInterval = useRef<NodeJS.Timeout>();

    const loadText = useCallback(() => {
        const t = getRandomTypingText(mode, difficulty);
        setText(t.text);
        setTyped("");
        setStarted(false);
        setFinished(false);
        setTimeLeft(duration);
        setLiveWpm(0);
        setAccuracy(100);
        setWpmHistory([]);
        clearInterval(timerRef.current);
        clearInterval(wpmInterval.current);
        setTimeout(() => inputRef.current?.focus(), 50);
    }, [mode, difficulty, duration]);

    useEffect(() => { loadText(); }, [loadText]);

    const calcWpm = useCallback((typedText: string) => {
        const elapsed = (Date.now() - startTime.current) / 60000;
        if (elapsed === 0) return 0;
        const words = typedText.trim().split(/\s+/).length;
        return Math.round(words / elapsed);
    }, []);

    const calcAccuracy = (typedText: string, targetText: string) => {
        if (!typedText) return 100;
        let correct = 0;
        for (let i = 0; i < typedText.length; i++) {
            if (typedText[i] === targetText[i]) correct++;
        }
        return Math.round((correct / typedText.length) * 100);
    };

    const finish = useCallback(async (finalTyped: string, elapsed: number) => {
        clearInterval(timerRef.current);
        clearInterval(wpmInterval.current);
        const correct = Array.from(finalTyped).filter((c, i) => c === text[i]).length;
        const acc = finalTyped.length > 0 ? Math.round((correct / finalTyped.length) * 100) : 0;
        const words = finalTyped.trim().split(/\s+/).length;
        const finalWpm = Math.round(words / (elapsed / 60));
        setWpm(finalWpm);
        setAccuracy(acc);
        setFinished(true);
        try {
            const r = await fetch("/api/typing/save", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ wpm: finalWpm, accuracy: acc, duration: elapsed, mode }),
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
                    if (t <= 1) { finish(val, duration); return 0; }
                    return t - 1;
                });
            }, 1000);
            wpmInterval.current = setInterval(() => {
                setLiveWpm(calcWpm(typed));
                setWpmHistory(prev => [...prev, { time: duration - timeLeft, wpm: calcWpm(typed) }]);
            }, 2000);
        }
        if (val.length >= text.length) { finish(val, (Date.now() - startTime.current) / 1000); return; }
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
            <div className="card-static p-8 rounded-xl text-center">
                <div className="text-7xl font-black gradient-text mb-2" style={{ fontFamily: "Inter, sans-serif" }}>{wpm}</div>
                <div className="text-lg mb-1" style={{ color: "var(--text-secondary)" }}>WPM</div>
                <div className="text-2xl font-bold mb-4">{accuracy}% accuracy</div>
                {xpEarned > 0 && <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold mb-4" style={{ background: "rgba(16,245,135,0.15)", color: "var(--accent-green)" }}>+{xpEarned} XP earned!</div>}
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
