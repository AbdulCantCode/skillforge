"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Flame, Code2, CheckSquare, Zap, Brain, MessageSquare, FileText, Video, Keyboard } from "lucide-react";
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
        <div className="space-y-6 max-w-6xl">
            {/* Greeting */}
            <div className="animate-fade-in-up">
                <h2 className="text-3xl font-bold" style={{ fontFamily: "Inter, sans-serif" }}>
                    {greeting()}, <span className="gradient-text">{firstName}</span> 👋
                </h2>
                <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
                    Level {level} · {toNext} XP to Level {level + 1}
                </p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map(({ label, value, icon: Icon, color }, i) => (
                    <div key={i} className={`card p-5 animate-fade-in-up stagger-${i + 1}`}>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>{label}</span>
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}20` }}>
                                <Icon size={16} style={{ color }} />
                            </div>
                        </div>
                        <div className="text-2xl font-black" style={{ fontFamily: "Inter, sans-serif", color }}>
                            {value}
                        </div>
                    </div>
                ))}
            </div>

            {/* XP Progress */}
            <div className="card p-5">
                <div className="flex items-center justify-between mb-3">
                    <div>
                        <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Level {level}</span>
                        <span className="text-xs ml-2" style={{ color: "var(--text-secondary)" }}>{xp} / {level * 500} XP</span>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(0,212,255,0.1)", color: "var(--accent-cyan)" }}>
                        {toNext} XP to Level {level + 1}
                    </span>
                </div>
                <div className="h-2.5 rounded-full" style={{ background: "var(--border)" }}>
                    <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${progress}%`, background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-green))" }} />
                </div>
            </div>

            {/* Activity Graph */}
            <div className="card p-5">
                <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Activity — Last 52 Weeks</h3>
                <div className="overflow-x-auto">
                    <div className="flex gap-1 relative">
                        {weeks.map((week, wi) => (
                            <div key={wi} className="flex flex-col gap-1">
                                {week.map((day) => {
                                    const count = activityMap.get(day) ?? 0;
                                    return (
                                        <div
                                            key={day}
                                            className={`activity-cell level-${getCellLevel(count)}`}
                                            onMouseEnter={(e) => setTooltip({ date: day, count, x: e.clientX, y: e.clientY })}
                                            onMouseLeave={() => setTooltip(null)}
                                        />
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-1.5 mt-3 text-xs" style={{ color: "var(--text-muted)" }}>
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map(l => <div key={l} className={`activity-cell level-${l}`} />)}
                    <span>More</span>
                </div>
            </div>

            {/* Tooltip */}
            {tooltip && (
                <div className="fixed z-50 px-2.5 py-1.5 rounded-lg text-xs pointer-events-none"
                    style={{ left: tooltip.x + 8, top: tooltip.y - 32, background: "var(--card-bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }}>
                    {tooltip.date}: {tooltip.count} activities
                </div>
            )}

            {/* Quick Actions */}
            <div>
                <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>QUICK ACTIONS</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {quickActions.map(({ href, icon: Icon, label, desc, color }) => (
                        <Link key={href} href={href} className="card p-4 flex items-center gap-3 no-underline">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ background: `${color}18` }}>
                                <Icon size={20} style={{ color }} />
                            </div>
                            <div>
                                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{label}</div>
                                <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{desc}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Recent Activity */}
            {recent.length > 0 && (
                <div className="card p-5">
                    <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-primary)" }}>Recent Activity</h3>
                    <div className="space-y-3">
                        {recent.map((item, i) => (
                            <div key={i} className="flex items-center justify-between py-2 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                                        style={{ background: item.status === "accepted" ? "rgba(16,245,135,0.15)" : "rgba(0,212,255,0.1)", color: item.status === "accepted" ? "var(--accent-green)" : "var(--accent-cyan)" }}>
                                        {item.type === "coding" ? "C" : item.type === "typing" ? "T" : "A"}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{item.title}</div>
                                        <div className="text-xs" style={{ color: "var(--text-muted)" }}>{item.date ? new Date(item.date).toLocaleDateString() : ""}</div>
                                    </div>
                                </div>
                                {item.xp > 0 && (
                                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(16,245,135,0.15)", color: "var(--accent-green)" }}>
                                        +{item.xp} XP
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
