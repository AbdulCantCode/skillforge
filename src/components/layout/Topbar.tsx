import { Bell, Menu, Search, X, Zap, Target, Book, Brain, MessageSquare } from "lucide-react";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { initials, nameToColor } from "@/lib/utils";

interface TopbarProps {
    title: string;
    onMenuClick: () => void;
}

const notifications = [
    { id: 1, title: "New Module Unlocked", description: "You've reached Level 5! Advanced React is now available.", type: "unlock", time: "2h ago" },
    { id: 2, title: "Daily Streak at Risk", description: "Complete one practice session to keep your 7-day streak alive.", type: "alert", time: "5h ago" },
    { id: 3, title: "Forge Analysis Ready", description: "Your latest coding submission has been analyzed.", type: "system", time: "1d ago" },
];

const searchItems = [
    { name: "Dashboard", href: "/dashboard", icon: Zap, category: "Navigation" },
    { name: "Coding Practice", href: "/coding", icon: Target, category: "Modules" },
    { name: "Aptitude Tests", href: "/aptitude", icon: Brain, category: "Modules" },
    { name: "Communication Skills", href: "/communication", icon: MessageSquare, category: "Modules" },
    { name: "Interview Prep", href: "/interview", icon: Book, category: "Resources" },
    { name: "Settings", href: "/settings", icon: Menu, category: "User" },
];

export default function Topbar({ title, onMenuClick }: TopbarProps) {
    const { data: session } = useSession();
    const [searchOpen, setSearchOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [notifs, setNotifs] = useState(notifications);
    const [query, setQuery] = useState("");
    const name = (session?.user?.name ?? "User");
    const color = nameToColor(name);

    useEffect(() => {
        const handleDown = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setSearchOpen((prev) => !prev);
            }
            if (e.key === "Escape") setSearchOpen(false);
        };
        document.addEventListener("keydown", handleDown);
        return () => document.removeEventListener("keydown", handleDown);
    }, []);

    const filtered = searchItems.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <>
            <header className="flex items-center justify-between px-8 py-5 border-b border-[var(--glass-border)] bg-[var(--bg-primary)] sticky top-0 z-40">
                <div className="flex items-center gap-4">
                    <button onClick={onMenuClick} className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-[var(--text-secondary)] hover:text-white transition-all">
                        <Menu size={20} />
                    </button>
                    <div className="flex flex-col">
                        <h1 className="text-xl font-black tracking-tight text-[var(--text-primary)]">{title}</h1>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <div className="w-1 h-1 rounded-full bg-[var(--accent-cyan)] animate-pulse"></div>
                            <span className="text-[10px] font-bold text-[var(--accent-cyan)] uppercase tracking-[0.2em]">Operational</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-5">
                    {/* Search Trigger */}
                    <button
                        onClick={() => setSearchOpen(true)}
                        className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-[var(--text-muted)] hover:border-[var(--accent-cyan)]/30 hover:bg-white/10 transition-all group"
                    >
                        <Search size={14} className="group-hover:text-[var(--accent-cyan)] transition-colors" />
                        <span className="text-xs font-bold uppercase tracking-widest">Search Module</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded border border-white/20 bg-white/5">⌘ K</span>
                    </button>

                    <div className="flex items-center gap-4 relative">
                        {/* Notifications */}
                        <button
                            onClick={() => setNotifOpen(!notifOpen)}
                            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)]/30 transition-all relative group"
                        >
                            <Bell size={20} />
                            {notifs.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--accent-cyan)] shadow-[0_0_10px_var(--accent-cyan)] animate-pulse" />}
                        </button>

                        {notifOpen && (
                            <div className="absolute top-full right-0 mt-3 w-80 bg-[#0A0C10] border border-white/10 rounded-2xl p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                                <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                                    <span className="text-xs font-black uppercase tracking-[0.2em] text-[var(--text-primary)]">Notifications</span>
                                    <button onClick={() => setNotifOpen(false)} className="text-[var(--text-muted)] hover:text-white"><X size={14} /></button>
                                </div>
                                <div className="space-y-3 max-h-[300px] overflow-y-auto scrollbar-hide">
                                    {notifs.length > 0 ? notifs.map(n => (
                                        <div key={n.id} className="p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group cursor-pointer">
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="text-xs font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">{n.title}</h4>
                                                <span className="text-[9px] text-[var(--text-muted)] font-bold">{n.time}</span>
                                            </div>
                                            <p className="text-[10px] text-[var(--text-secondary)] leading-relaxed">{n.description}</p>
                                        </div>
                                    )) : (
                                        <div className="py-8 text-center text-[var(--text-muted)] text-[10px] font-bold uppercase tracking-widest">No New Alerts</div>
                                    )}
                                </div>
                                {notifs.length > 0 && (
                                    <button
                                        onClick={() => setNotifs([])}
                                        className="w-full mt-4 py-2 text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-cyan)] transition-colors active:scale-95"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>
                        )}

                        <Link href="/settings" className="relative group rounded-xl overflow-hidden p-[2px] bg-gradient-to-tr from-[var(--accent-cyan)] to-[var(--accent-purple)] transition-transform hover:scale-110 active:scale-95 shadow-lg" title="Go to Settings">
                            <div className="bg-[var(--bg-primary)] rounded-[10px] p-[1px]">
                                {session?.user?.image ? (
                                    <img src={session.user.image} alt="Profile" className="w-8 h-8 rounded-[9px] object-cover" />
                                ) : (
                                    <div className="w-8 h-8 rounded-[9px] flex items-center justify-center text-xs font-black text-white" style={{ background: color }}>{initials(name)}</div>
                                )}
                            </div>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Command Palette */}
            {searchOpen && (
                <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in" onClick={() => setSearchOpen(false)} />
                    <div className="relative w-full max-w-xl card overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                        <div className="flex items-center px-4 border-b border-white/10">
                            <Search className="text-[var(--text-muted)] mt-0.5" size={18} />
                            <input
                                autoFocus
                                placeholder="Type to search modules..."
                                className="w-full bg-transparent p-4 outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] font-medium"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                            <div className="flex items-center gap-1.5 ml-2">
                                <span className="text-[10px] px-2 py-0.5 rounded border border-white/20 bg-white/5 text-[var(--text-muted)]">ESC</span>
                            </div>
                        </div>
                        <div className="max-h-[60vh] overflow-y-auto p-4 custom-scrollbar">
                            <div className="space-y-6">
                                {Array.from(new Set(filtered.map(i => i.category))).map(cat => (
                                    <div key={cat}>
                                        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3 px-3">{cat}</h3>
                                        <div className="space-y-1">
                                            {filtered.filter(i => i.category === cat).map(item => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => setSearchOpen(false)}
                                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all group no-underline"
                                                >
                                                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 group-hover:border-[var(--accent-cyan)]/30 group-hover:text-[var(--accent-cyan)] transition-colors">
                                                        <item.icon size={16} />
                                                    </div>
                                                    <span className="text-sm font-bold text-[var(--text-secondary)] group-hover:text-white transition-colors">{item.name}</span>
                                                    <span className="ml-auto text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Open Module</span>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                                {filtered.length === 0 && (
                                    <div className="py-12 text-center">
                                        <Search className="mx-auto text-[var(--text-muted)] mb-3 opacity-20" size={32} />
                                        <p className="text-sm font-bold text-[var(--text-muted)]">No results for &quot;{query}&quot;</p>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="p-3 border-t border-white/10 bg-white/[0.02] flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--text-muted)]">
                                    <X size={10} /> Esc to close
                                </span>
                            </div>
                            <span className="text-[10px] font-black tracking-widest text-[var(--accent-cyan)] uppercase">SkillForge Global Search</span>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
