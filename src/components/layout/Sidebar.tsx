"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
    LayoutDashboard, Code2, Brain, MessageSquare, FileText,
    Video, Keyboard, Award, Trophy, Settings, LogOut, Zap, ChevronRight
} from "lucide-react";
import { getLevel, levelProgress, initials, nameToColor } from "@/lib/utils";

const nav = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/coding", label: "Coding", icon: Code2 },
    { href: "/aptitude", label: "Aptitude", icon: Brain },
    { href: "/communication", label: "Communication", icon: MessageSquare },
    { href: "/resume", label: "Resume Builder", icon: FileText },
    { href: "/interview", label: "Mock Interview", icon: Video },
    { href: "/typing", label: "Typing Test", icon: Keyboard },
    { href: "/certifications", label: "Certifications", icon: Award },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ onClose }: { onClose?: () => void }) {
    const pathname = usePathname();
    const { data: session } = useSession();
    const user = session?.user as { name?: string; totalXp?: number } | undefined;
    const xp = (user as Record<string, unknown>)?.totalXp as number ?? 0;
    const lvl = getLevel(xp);
    const progress = levelProgress(xp);
    const name = user?.name ?? "User";
    const color = nameToColor(name);

    return (
        <aside
            style={{ background: "var(--bg-secondary)", borderRight: "1px solid var(--border)" }}
            className="flex flex-col h-full w-64 overflow-y-auto"
        >
            {/* Logo */}
            <div className="flex items-center gap-2 px-5 py-5 border-b" style={{ borderColor: "var(--border)" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center animate-pulse-glow"
                    style={{ background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))" }}>
                    <Zap size={16} className="text-white" />
                </div>
                <span className="gradient-text font-bold text-lg" style={{ fontFamily: "Inter, sans-serif" }}>SkillForge</span>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-3 space-y-1">
                {nav.map(({ href, label, icon: Icon }) => {
                    const active = pathname === href || pathname.startsWith(href + "/");
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`sidebar-link ${active ? "active" : ""}`}
                            onClick={onClose}
                        >
                            <Icon size={18} />
                            <span>{label}</span>
                            {active && <ChevronRight size={14} className="ml-auto" style={{ color: "var(--accent-cyan)" }} />}
                        </Link>
                    );
                })}
            </nav>

            {/* User XP */}
            {session && (
                <div className="p-4 border-t" style={{ borderColor: "var(--border)" }}>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                            style={{ background: color }}>
                            {initials(name)}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>{name}</p>
                            <p className="text-xs" style={{ color: "var(--accent-green)" }}>Level {lvl} · {xp} XP</p>
                        </div>
                    </div>
                    <div className="h-1.5 rounded-full mb-3" style={{ background: "var(--border)" }}>
                        <div className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${progress}%`, background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-green))" }} />
                    </div>
                    <button
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="flex items-center gap-2 w-full text-sm px-2 py-1.5 rounded-lg transition-colors"
                        style={{ color: "var(--text-muted)" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "var(--accent-red)")}
                        onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                    >
                        <LogOut size={15} />
                        Sign out
                    </button>
                </div>
            )}
        </aside>
    );
}
