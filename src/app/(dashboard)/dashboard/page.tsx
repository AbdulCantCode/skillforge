"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Flame, Code2, CheckSquare, Zap, Brain, MessageSquare, FileText, Video, Keyboard, ChevronRight } from "lucide-react";
import { getLevel, levelProgress, xpToNextLevel, greeting, buildWeekGrid } from "@/lib/utils";

interface Activity { date: string; count: number; }
interface RecentItem { type: string; title: string; status: string; xp: number; date: string | null; }

export default function DashboardPage() {
    const { data: session } = useSession();
    const [stats, setStats] = useState({ totalXp: 0, problemsSolved: 0, testsCompleted: 0, streakDays: 0 });
    const [activity, setActivity] = useState<Activity[]>([]);
    const [recent, setRecent] = useState<RecentItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [tooltip, setTooltip] = useState<{ date: string; count: number; x: number; y: number } | null>(null);

    useEffect(() => {
        fetch("/api/progress").then(r => r.json()).then(d => {
            if (d.stats) setStats(d.stats);
            if (d.activity) setActivity(d.activity);
            if (d.recentActivity) setRecent(d.recentActivity);
            setLoading(false);
        }).catch(() => setLoading(false));
    }, []);

    const name = session?.user?.name ?? "User";
    const firstName = name.split(" ")[0];
    const xp = stats.totalXp;
    const level = getLevel(xp);
    const progress = levelProgress(xp);
    const toNext = xpToNextLevel(xp);

    const activityMap = new Map(activity.map(a => [a.date, a.count]));
    const grid = buildWeekGrid();
    const weeks: string[][] = [];
    for (let i = 0; i < grid.length; i += 7) weeks.push(grid.slice(i, i + 7));

    const getCellLevel = (count: number) => {
        if (count === 0) return 0;
        if (count <= 1) return 1;
        if (count <= 3) return 2;
        if (count <= 5) return 3;
        return 4;
    };

    const statCards = [
        { label: "Total XP", value: xp.toLocaleString(), icon: Zap, color: "var(--accent-green)" },
        { label: "Problems Solved", value: stats.problemsSolved, icon: Code2, color: "var(--accent-cyan)" },
        { label: "Tests Completed", value: stats.testsCompleted, icon: CheckSquare, color: "var(--accent-purple)" },
        { label: "Day Streak", value: stats.streakDays, icon: Flame, color: "var(--accent-orange)" },
    ];

    const quickActions = [
        { href: "/coding", icon: Code2, label: "Solve a Problem", desc: "Practice DSA", color: "var(--accent-cyan)" },
        { href: "/aptitude", icon: Brain, label: "Take a Test", desc: "Quantitative & Logical", color: "var(--accent-purple)" },
        { href: "/interview", icon: Video, label: "Mock Interview", desc: "AI Interviewer", color: "var(--accent-green)" },
        { href: "/resume", icon: FileText, label: "Build Resume", desc: "AI Analysis", color: "var(--accent-orange)" },
        { href: "/typing", icon: Keyboard, label: "Typing Test", desc: "Boost your WPM", color: "#a78bfa" },
        { href: "/communication", icon: MessageSquare, label: "Comm Coach", desc: "AI English Coach", color: "#34d399" },
    ];

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="skeleton h-8 w-64 rounded-lg" />
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, i) => <div key={i} className="skeleton h-28 rounded-xl" />)}
                </div>
                <div className="skeleton h-40 rounded-xl" />
            </div>
        );
    }

    return (
        <div className="space-y-8 max-w-7xl pb-10">
            {/* Header / Greeting */}
            <div className="animate-fade-in-up flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                    <h2 className="text-4xl font-black tracking-tight flex items-center gap-3">
                        {greeting()}, <span className="bg-gradient-to-r from-[var(--accent-cyan)] to-[var(--accent-purple)] bg-clip-text text-transparent italic">{firstName}</span>
                        <span className="text-3xl">👋</span>
                    </h2>
                    <p className="text-[var(--text-secondary)] font-medium mt-2 flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[var(--accent-cyan)] text-xs font-bold uppercase tracking-widest">Level {level}</span>
                        <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]"></span>
                        <span>{toNext} XP until you reach Level {level + 1}</span>
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/5 backdrop-blur-sm">
                    {statCards.map(({ value, icon: Icon, color }, i) => (
                        i === 3 && ( // Just show streak in header for "cool" factor
                            <div key={i} className="flex items-center gap-3 px-4 py-2">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ background: `${color}20`, boxShadow: `0 0 15px ${color}15` }}>
                                    <Icon size={20} style={{ color }} />
                                </div>
                                <div>
                                    <div className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-tighter">Current Streak</div>
                                    <div className="text-xl font-black leading-none" style={{ color }}>{value} Days</div>
                                </div>
                            </div>
                        )
                    ))}
                </div>
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map(({ label, value, icon: Icon, color }, i) => (
                    <div key={i} className={`card p-6 animate-fade-in-up group relative overflow-hidden stagger-${i + 1}`}>
                        <div className="absolute -top-10 -right-10 w-32 h-32 blur-[60px] opacity-10 rounded-full transition-opacity group-hover:opacity-30" style={{ background: color }}></div>
                        <div className="flex items-start justify-between mb-6">
                            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-[0.2em]">{label}</span>
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:rotate-12" style={{ background: `${color}15`, border: `1px solid ${color}20` }}>
                                <Icon size={20} style={{ color }} />
                            </div>
                        </div>
                        <div className="flex items-baseline gap-1">
                            <div className="text-4xl font-black tracking-tight" style={{ color: i === 0 || i === 3 ? color : "var(--text-primary)" }}>
                                {value}
                            </div>
                            {i === 0 && <span className="text-xs font-bold text-[var(--text-muted)]">XP</span>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Progress & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Progress Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* XP Progress Card */}
                    <div className="card p-8 bg-gradient-to-br from-white/[0.03] to-transparent">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                                <Zap size={20} className="text-[var(--accent-cyan)]" />
                                Growth Track
                            </h3>
                            <button className="text-xs font-bold text-[var(--accent-cyan)] hover:opacity-80 underline underline-offset-4">View Rank</button>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-black text-white">{xp.toLocaleString()}</span>
                                    <span className="text-sm font-bold text-[var(--text-muted)]">/ {(level * 500).toLocaleString()} XP Total</span>
                                </div>
                                <span className="text-xs font-black text-[var(--accent-green)] italic">
                                    +{(progress).toFixed(0)}% DONE
                                </span>
                            </div>

                            <div className="h-4 rounded-full bg-white/5 border border-white/10 p-1 relative overflow-hidden group">
                                <div className="h-full rounded-full transition-all duration-1000 ease-out relative shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                                    style={{
                                        width: `${progress}%`,
                                        background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))"
                                    }}>
                                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] animate-shimmer" style={{ backgroundSize: '1000% 100%' }}></div>
                                </div>
                            </div>
                            <p className="text-[11px] font-bold text-[var(--text-muted)] text-right uppercase tracking-widest">{toNext} XP until next rank</p>
                        </div>
                    </div>

                    {/* Activity Feed / Grid */}
                    <div className="card p-8 group">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-lg font-black tracking-tight flex items-center gap-2">
                                <Keyboard size={20} className="text-[var(--accent-purple)]" />
                                Contribution Pulse
                            </h3>
                            <div className="flex items-center gap-2 text-[10px] font-bold text-[var(--text-muted)] italic">
                                <span>Quiet</span>
                                <div className="flex gap-1">
                                    {[0, 1, 2, 3, 4].map(l => <div key={l} className={`w-3 h-3 rounded-sm activity-cell level-${l}`} />)}
                                </div>
                                <span>Active</span>
                            </div>
                        </div>

                        <div className="overflow-x-auto pb-4 scrollbar-hide">
                            <div className="flex gap-1 relative justify-between">
                                {weeks.map((week, wi) => (
                                    <div key={wi} className="flex flex-col gap-1">
                                        {week.map((day) => {
                                            const count = activityMap.get(day) ?? 0;
                                            return (
                                                <div
                                                    key={day}
                                                    className={`activity-cell level-${getCellLevel(count)} w-3.5 h-3.5 sm:w-4 sm:h-4`}
                                                    onMouseEnter={(e) => setTooltip({ date: day, count, x: e.clientX, y: e.clientY })}
                                                    onMouseLeave={() => setTooltip(null)}
                                                />
                                            );
                                        })}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Quick Actions & Recent */}
                <div className="space-y-8">
                    <div className="space-y-4">
                        <h3 className="text-xs font-black text-[var(--text-muted)] uppercase tracking-[0.3em]">Mastery Paths</h3>
                        <div className="grid grid-cols-1 gap-3">
                            {quickActions.map(({ href, icon: Icon, label, desc, color }) => (
                                <Link key={href} href={href} className="card p-4 flex items-center gap-4 group/action hover:scale-[1.02] transition-transform no-underline">
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover/action:shadow-lg"
                                        style={{ background: `${color}15`, border: `1px solid ${color}20`, boxShadow: `0 0 10px ${color}05` }}>
                                        <Icon size={22} style={{ color }} />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-sm font-black text-[var(--text-primary)] group-hover/action:text-[var(--accent-cyan)] transition-colors">{label}</div>
                                        <div className="text-[11px] font-bold text-[var(--text-secondary)] uppercase tracking-tight opacity-70">{desc}</div>
                                    </div>
                                    <ChevronRight size={16} className="ml-auto text-[var(--text-muted)] group-hover/action:text-[var(--text-primary)] group-hover/action:translate-x-1 transition-all" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity Section */}
            {recent.length > 0 && (
                <div className="card p-8">
                    <h3 className="text-lg font-black tracking-tight mb-8">Pulse Feed</h3>
                    <div className="space-y-4">
                        {recent.map((item) => (
                            <div key={item.title + item.date} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-colors group/item">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black transition-transform group-hover/item:scale-110"
                                        style={{ background: item.status === "accepted" ? "rgba(74,222,128,0.1)" : "rgba(34,211,238,0.1)", color: item.status === "accepted" ? "var(--accent-green)" : "var(--accent-cyan)", border: `1px solid ${item.status === "accepted" ? "rgba(74,222,128,0.2)" : "rgba(34,211,238,0.2)"}` }}>
                                        {item.type === "coding" ? <Code2 size={16} /> : item.type === "typing" ? <Keyboard size={16} /> : <Brain size={16} />}
                                    </div>
                                    <div>
                                        <div className="text-sm font-black text-white uppercase tracking-tight">{item.title}</div>
                                        <div className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{item.date ? new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : ""}</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${item.status === 'accepted' ? 'border-green-500/30 text-green-400 bg-green-500/5' : 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5'}`}>
                                        {item.status}
                                    </span>
                                    {item.xp > 0 && (
                                        <span className="text-sm font-black text-[var(--accent-green)] tabular-nums">
                                            +{item.xp} XP
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Tooltip Overlay */}
            {tooltip && (
                <div className="fixed z-[100] px-4 py-2 rounded-xl text-xs font-bold pointer-events-none shadow-2xl glass animate-fade-in-up"
                    style={{ left: tooltip.x + 12, top: tooltip.y - 48, borderColor: "var(--border-hover)" }}>
                    <div className="text-[var(--accent-cyan)] mb-0.5">{new Date(tooltip.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</div>
                    <div className="text-white">{tooltip.count} Activities Completed</div>
                </div>
            )}
        </div>
    );
}
