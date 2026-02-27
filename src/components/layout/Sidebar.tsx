"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
    LayoutDashboard, Code2, Brain, MessageSquare, FileText,
    Video, Keyboard, Award, Trophy, Settings, LogOut, Zap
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
            className="flex flex-col h-full w-64 bg-[var(--bg-secondary)] border-r border-[var(--glass-border)] relative overflow-hidden group/sidebar shadow-2xl"
        >
            {/* Ambient Sidebar Glow */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-10%] left-[-20%] w-[100%] h-[40%] bg-[var(--accent-cyan)] opacity-5 blur-[100px] rounded-full"></div>
            </div>

            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-6 border-b border-[var(--glass-border)] bg-white/5 backdrop-blur-md">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden group-hover/sidebar:rotate-6 transition-transform duration-500"
                    style={{ background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))" }}>
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    <Zap size={18} className="text-white relative z-10" />
                </div>
                <div className="flex flex-col">
                    <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent italic">SkillForge</span>
                    <span className="text-[10px] font-bold text-[var(--accent-cyan)] uppercase tracking-[0.2em] leading-none mt-1">AI Powered</span>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-4 space-y-1.5 scrollbar-hide">
                {nav.map(({ href, label, icon: Icon }) => {
                    const active = pathname === href || pathname.startsWith(href + "/");
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 relative group/link ${active
                                ? "bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)] shadow-[inset_0_0_20px_rgba(34,211,238,0.05)]"
                                : "text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text-primary)]"
                                }`}
                            onClick={onClose}
                        >
                            <div className={`p-1.5 rounded-lg transition-colors ${active ? "bg-[var(--accent-cyan)]/20 shadow-lg" : "bg-transparent group-hover/link:bg-white/5"}`}>
                                <Icon size={18} className={active ? "text-[var(--accent-cyan)]" : "text-inherit"} />
                            </div>
                            <span>{label}</span>
                            {active && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)]"></div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile / Status */}
            {session && (
                <div className="p-5 border-t border-[var(--glass-border)] bg-black/20 backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-4 group/user pointer-events-none">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black text-white flex-shrink-0 shadow-xl border border-white/20 relative overflow-hidden"
                            style={{ background: color }}>
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
                            <span className="relative z-10">{initials(name)}</span>
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-bold truncate text-[var(--text-primary)]">{name}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-green)] animate-pulse"></div>
                                <p className="text-[11px] font-bold text-[var(--accent-green)] uppercase tracking-wider">Lvl {lvl} · {xp} XP</p>
                            </div>
                        </div>
                    </div>

                    <div className="h-2 rounded-full mb-4 bg-white/5 border border-white/5 p-[2px] overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000 ease-out relative"
                            style={{
                                width: `${progress}%`,
                                background: "linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))",
                                boxShadow: "0 0 10px rgba(34,211,238,0.5)"
                            }}>
                            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)] animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
                        </div>
                    </div>

                    <button
                        onClick={() => signOut({ callbackUrl: "/login" })}
                        className="flex items-center gap-2 w-full text-xs font-bold px-3 py-2 rounded-lg transition-all duration-300 border border-transparent hover:border-red-500/30 hover:bg-red-500/5 text-[var(--text-muted)] hover:text-red-400 group/logout"
                    >
                        <LogOut size={14} className="group-hover/logout:-translate-x-1 transition-transform" />
                        Sign out
                    </button>
                </div>
            )}
        </aside>
    );
}
