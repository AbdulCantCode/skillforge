"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { getAptitudeQuestions } from "@/lib/questions";
import type { AptitudeQuestion } from "@/types";
import { Clock, CheckCircle, XCircle, SkipForward } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

type State = "select" | "test" | "results";

const categories = [
    { id: "quantitative", label: "Quantitative Aptitude", desc: "Number systems, percentages, ratios, time & work, profit/loss", icon: "🔢", color: "var(--accent-cyan)" },
    { id: "logical", label: "Logical Reasoning", desc: "Series, coding-decoding, blood relations, direction sense", icon: "🧩", color: "var(--accent-purple)" },
    { id: "verbal", label: "Verbal Ability", desc: "Synonyms, antonyms, fill in the blanks, grammar, analogies", icon: "📝", color: "var(--accent-green)" },
];

export default function AptitudePage() {
    const [state, setState] = useState<State>("select");
    const [category, setCategory] = useState("quantitative");
    const [numQ, setNumQ] = useState(10);
    const [timeLimit, setTimeLimit] = useState(10);
    const [questions, setQuestions] = useState<AptitudeQuestion[]>([]);
    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState<(number | null)[]>([]);
    const [timeLeft, setTimeLeft] = useState(0);
    const [xpEarned, setXpEarned] = useState(0);
    const timerRef = useRef<NodeJS.Timeout>();

    const startTest = () => {
        const qs = getAptitudeQuestions(category, numQ);
        setQuestions(qs);
        setAnswers(new Array(qs.length).fill(null));
        setCurrent(0);
        setTimeLeft(timeLimit * 60);
        setState("test");
    };

    const submitTest = useCallback(async (ans: (number | null)[]) => {
        clearInterval(timerRef.current);
        const score = ans.reduce((acc: number, a, i) => acc + (a !== null && a === questions[i]?.correct ? 1 : 0), 0);
        setState("results");
        const timeTaken = timeLimit * 60 - timeLeft;
        try {
            const r = await fetch("/api/aptitude/submit", {
                method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ category, score, totalQuestions: questions.length, timeTaken }),
            });
            const d = await r.json();
            if (d.xp) setXpEarned(d.xp);
        } catch { /* silent fail */ }
    }, [questions, timeLeft, timeLimit, category]);

    useEffect(() => {
        if (state !== "test") return;
        timerRef.current = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) { submitTest(answers); return 0; }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [state, answers, submitTest]);

    const q = questions[current];
    const score = answers.reduce((a: number, ans, i) => a + (ans !== null && ans === questions[i]?.correct ? 1 : 0), 0);
    const wrong = answers.reduce((a: number, ans, i) => a + (ans !== null && ans !== questions[i]?.correct ? 1 : 0), 0);
    const skipped = answers.filter(a => a === null).length;

    const mm = Math.floor(timeLeft / 60).toString().padStart(2, "0");
    const ss = (timeLeft % 60).toString().padStart(2, "0");
    const timerColor = timeLeft < 60 ? "var(--accent-red)" : "var(--text-primary)";

    if (state === "select") return (
        <div className="max-w-3xl space-y-8">
            <div>
                <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: "Inter, sans-serif" }}>Aptitude Tests</h2>
                <p style={{ color: "var(--text-secondary)" }} className="text-sm">Choose a category and test yourself with timed questions.</p>
            </div>
            <div className="grid gap-4">
                {categories.map(cat => (
                    <button key={cat.id} onClick={() => setCategory(cat.id)}
                        className={`card text-left p-5 flex items-start gap-4 transition-all`}
                        style={{ borderColor: category === cat.id ? cat.color : undefined, boxShadow: category === cat.id ? `0 0 0 1px ${cat.color}` : undefined }}>
                        <span className="text-3xl">{cat.icon}</span>
                        <div>
                            <div className="font-bold text-base mb-1" style={{ fontFamily: "Inter, sans-serif" }}>{cat.label}</div>
                            <div className="text-sm" style={{ color: "var(--text-secondary)" }}>{cat.desc}</div>
                            <div className="text-xs mt-2 font-semibold" style={{ color: cat.color }}>20 Questions Available</div>
                        </div>
                    </button>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-6">
                <div>
                    <label className="text-sm font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>Number of Questions</label>
                    <div className="flex gap-2">
                        {[10, 20].map(n => (
                            <button key={n} onClick={() => setNumQ(n)} className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors`}
                                style={{ background: numQ === n ? "rgba(0,212,255,0.15)" : "var(--card-bg)", border: `1px solid ${numQ === n ? "var(--accent-cyan)" : "var(--border)"}`, color: numQ === n ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                                {n}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="text-sm font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>Time Limit</label>
                    <div className="flex gap-2">
                        {[10, 20].map(t => (
                            <button key={t} onClick={() => setTimeLimit(t)} className="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                                style={{ background: timeLimit === t ? "rgba(0,212,255,0.15)" : "var(--card-bg)", border: `1px solid ${timeLimit === t ? "var(--accent-cyan)" : "var(--border)"}`, color: timeLimit === t ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                                {t} min
                            </button>
                        ))}
                    </div>
                </div>
            </div>
            <button onClick={startTest} className="btn-primary px-8 py-3 text-base">Start Test →</button>
        </div>
    );

    if (state === "test" && q) return (
        <div className="max-w-2xl space-y-5">
            {/* Progress + Timer */}
            <div className="flex items-center justify-between">
                <div className="flex-1 mr-4">
                    <div className="flex justify-between text-xs mb-1" style={{ color: "var(--text-secondary)" }}>
                        <span>Question {current + 1} of {questions.length}</span>
                        <span>{score} correct</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: "var(--border)" }}>
                        <div className="h-full rounded-full transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%`, background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-green))" }} />
                    </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: `${timerColor}18`, border: `1px solid ${timerColor}40` }}>
                    <Clock size={14} style={{ color: timerColor }} />
                    <span className="font-mono font-bold text-sm" style={{ color: timerColor }}>{mm}:{ss}</span>
                </div>
            </div>

            <div className="card-static p-6 rounded-xl">
                <div className="flex items-start gap-3 mb-5">
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold mt-0.5 flex-shrink-0" style={{ background: "rgba(0,212,255,0.1)", color: "var(--accent-cyan)" }}>Q{current + 1}</span>
                    <p className="text-base font-medium leading-relaxed" style={{ color: "var(--text-primary)" }}>{q.question}</p>
                </div>
                <div className="space-y-3">
                    {q.options.map((opt, i) => (
                        <button key={i} onClick={() => { const a = [...answers]; a[current] = i; setAnswers(a); }}
                            className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center gap-3"
                            style={{
                                background: answers[current] === i ? "rgba(0,212,255,0.12)" : "var(--bg-primary)",
                                border: `1px solid ${answers[current] === i ? "var(--accent-cyan)" : "var(--border)"}`,
                                color: answers[current] === i ? "var(--accent-cyan)" : "var(--text-primary)"
                            }}>
                            <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                                style={{ background: answers[current] === i ? "var(--accent-cyan)" : "var(--border)", color: answers[current] === i ? "var(--bg-primary)" : "var(--text-secondary)" }}>
                                {String.fromCharCode(65 + i)}
                            </span>
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex justify-between">
                <button disabled={current === 0} onClick={() => setCurrent(c => c - 1)} className="btn-secondary px-4 py-2 text-sm disabled:opacity-40">← Previous</button>
                {current < questions.length - 1
                    ? <button onClick={() => setCurrent(c => c + 1)} className="btn-primary px-4 py-2 text-sm">Next →</button>
                    : <button onClick={() => submitTest(answers)} className="btn-primary px-4 py-2 text-sm">Submit Test ✓</button>}
            </div>
        </div>
    );

    if (state === "results") {
        const pieData = [
            { name: "Correct", value: score, color: "var(--accent-green)" },
            { name: "Wrong", value: wrong, color: "var(--accent-red)" },
            { name: "Skipped", value: skipped, color: "var(--text-muted)" },
        ];
        return (
            <div className="max-w-2xl space-y-6">
                <div className="card-static p-6 rounded-xl text-center">
                    <div className="text-5xl font-black gradient-text mb-1" style={{ fontFamily: "Inter, sans-serif" }}>{score}/{questions.length}</div>
                    <div className="text-xl font-bold mb-2">{Math.round((score / Math.max(questions.length, 1)) * 100)}%</div>
                    {xpEarned > 0 && <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold" style={{ background: "rgba(16,245,135,0.15)", color: "var(--accent-green)" }}>+{xpEarned} XP earned!</div>}
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Pie><Tooltip /></PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="space-y-3">
                    {questions.map((q, i) => (
                        <div key={i} className="card-static p-4 rounded-xl">
                            <div className="flex items-start gap-2 mb-3">
                                {answers[i] === q.correct ? <CheckCircle size={16} style={{ color: "var(--accent-green)", flexShrink: 0, marginTop: 2 }} />
                                    : answers[i] === null ? <SkipForward size={16} style={{ color: "var(--text-muted)", flexShrink: 0, marginTop: 2 }} />
                                        : <XCircle size={16} style={{ color: "var(--accent-red)", flexShrink: 0, marginTop: 2 }} />}
                                <p className="text-sm" style={{ color: "var(--text-primary)" }}>{q.question}</p>
                            </div>
                            {answers[i] !== null && answers[i] !== q.correct && (
                                <div className="text-xs mb-1" style={{ color: "var(--accent-red)" }}>Your answer: {q.options[answers[i]!]}</div>
                            )}
                            <div className="text-xs mb-1" style={{ color: "var(--accent-green)" }}>Correct: {q.options[q.correct]}</div>
                            <div className="text-xs" style={{ color: "var(--text-muted)" }}>💡 {q.explanation}</div>
                        </div>
                    ))}
                </div>
                <div className="flex gap-3">
                    <button onClick={startTest} className="btn-primary px-5 py-2">Try Again</button>
                    <button onClick={() => setState("select")} className="btn-secondary px-5 py-2">Change Category</button>
                </div>
            </div>
        );
    }
    return null;
}
