"use client";
import { Bell, Menu } from "lucide-react";
import { useSession } from "next-auth/react";
import { initials, nameToColor } from "@/lib/utils";

interface TopbarProps {
    title: string;
    onMenuClick: () => void;
}

export default function Topbar({ title, onMenuClick }: TopbarProps) {
    const { data: session } = useSession();
    const name = (session?.user?.name ?? "User");
    const color = nameToColor(name);

    return (
        <header
            className="flex items-center justify-between px-6 py-4 border-b"
            style={{ background: "var(--bg-secondary)", borderColor: "var(--border)" }}
        >
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-lg transition-colors"
                    style={{ color: "var(--text-secondary)" }}
                >
                    <Menu size={20} />
                </button>
                <h1 className="text-lg font-bold" style={{ fontFamily: "Inter, sans-serif", color: "var(--text-primary)" }}>
                    {title}
                </h1>
            </div>
            <div className="flex items-center gap-3">
                <button className="p-2 rounded-lg transition-colors relative"
                    style={{ color: "var(--text-secondary)" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "var(--accent-cyan)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
                        style={{ background: "var(--accent-cyan)" }} />
                </button>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                    style={{ background: color }}>
                    {initials(name)}
                </div>
            </div>
        </header>
    );
}
