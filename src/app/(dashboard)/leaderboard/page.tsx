"use client";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Crown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { initials, nameToColor } from "@/lib/utils";

interface LBUser { id: string; name: string; college: string; totalXp: number; rank: number; }

export default function LeaderboardPage() {
    const { data: session } = useSession();
    const [users, setUsers] = useState<LBUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/leaderboard").then(r => r.json()).then(d => {
            const sorted = (d.users ?? []).sort((a: LBUser, b: LBUser) => b.totalXp - a.totalXp).map((u: LBUser, i: number) => ({ ...u, rank: i + 1 }));
            setUsers(sorted);
        }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const top3 = users.slice(0, 3);
    const myId = session?.user?.id;

    const podiumOrder = top3.length === 3 ? [top3[1], top3[0], top3[2]] : top3;
    const podiumHeights = ["podium-2", "podium-1", "podium-3"];
    const medals = top3.length === 3 ? ["🥈", "🥇", "🥉"] : ["🥇", "🥈", "🥉"];

    if (loading) return (
        <div className="space-y-4">
            <div className="skeleton h-48 rounded-xl" />
            <div className="skeleton h-64 rounded-xl" />
        </div>
    );

    return (
        <div className="max-w-4xl space-y-6">
            {/* Podium */}
            {top3.length >= 1 && (
                <div className="card-static p-6 rounded-xl">
                    <h3 className="text-center text-sm font-semibold mb-6" style={{ color: "var(--text-secondary)" }}>TOP PERFORMERS</h3>
                    <div className="flex items-end justify-center gap-4">
                        {(top3.length === 3 ? podiumOrder : top3).map((user, i) => (
                            <div key={user.id} className="flex flex-col items-center" style={{ width: 120 }}>
                                {i === 1 && top3.length === 3 && <Crown size={20} style={{ color: "#FFD700", marginBottom: 4 }} />}
                                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold text-white mb-2 border-2"
                                    style={{ background: nameToColor(user.name), borderColor: i === 1 ? "#FFD700" : "transparent" }}>
                                    {initials(user.name)}
                                </div>
                                <div className="text-sm font-semibold truncate w-full text-center" style={{ color: "var(--text-primary)" }}>{user.name.split(" ")[0]}</div>
                                <div className="text-xs truncate w-full text-center" style={{ color: "var(--text-secondary)" }}>{user.college.substring(0, 15)}</div>
                                <div className="text-xs font-bold mt-0.5" style={{ color: "var(--accent-cyan)" }}>{user.totalXp.toLocaleString()} XP</div>
                                <div className={`w-full mt-2 flex items-end justify-center rounded-t-lg ${top3.length === 3 ? podiumHeights[i] : "podium-" + (i + 1)}`}>
                                    <span className="text-2xl mb-2">{medals[i]}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Bar Chart */}
            {users.length > 0 && (
                <div className="card-static p-5 rounded-xl">
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--text-secondary)" }}>TOP 10 BY XP</h3>
                    <ResponsiveContainer width="100%" height={180}>
                        <BarChart data={users.slice(0, 10)} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,212,255,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 10 }} tickFormatter={v => v.split(" ")[0]} />
                            <YAxis tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                            <Tooltip contentStyle={{ background: "var(--card-bg)", border: "1px solid var(--border)", color: "var(--text-primary)" }} />
                            <Bar dataKey="totalXp" fill="var(--accent-cyan)" radius={[4, 4, 0, 0]} name="XP" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}

            {/* Full Table */}
            <div className="card-static rounded-xl overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr style={{ borderBottom: "1px solid var(--border)" }}>
                            {["Rank", "User", "College", "XP"].map(h => (
                                <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => {
                            const isMe = user.id === myId;
                            return (
                                <tr key={user.id} style={{ borderBottom: "1px solid var(--border)", background: isMe ? "rgba(0,212,255,0.06)" : "transparent" }}>
                                    <td className="px-4 py-3 text-sm font-mono" style={{ color: user.rank <= 3 ? "var(--accent-orange)" : "var(--text-secondary)" }}>
                                        #{user.rank}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                                                style={{ background: nameToColor(user.name) }}>
                                                {initials(user.name)}
                                            </div>
                                            <div>
                                                <div className="text-sm font-medium flex items-center gap-1.5" style={{ color: "var(--text-primary)" }}>
                                                    {user.name}
                                                    {isMe && <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(0,212,255,0.2)", color: "var(--accent-cyan)" }}>You</span>}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-secondary)" }}>{user.college}</td>
                                    <td className="px-4 py-3 text-sm font-semibold" style={{ color: "var(--accent-green)" }}>{user.totalXp.toLocaleString()}</td>
                                </tr>
                            );
                        })}
                        {users.length === 0 && (
                            <tr><td colSpan={4} className="px-4 py-8 text-center text-sm" style={{ color: "var(--text-muted)" }}>No users yet. Be the first!</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
