"use client";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { Loader2, Download, AlertTriangle } from "lucide-react";
import { getLevel, initials, nameToColor } from "@/lib/utils";

export default function SettingsPage() {
    const { data: session, update } = useSession();
    const [profile, setProfile] = useState({ name: "", college: "", branch: "", year: "", image: "" as string | null });
    const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
    const [profileMsg, setProfileMsg] = useState("");
    const [pwMsg, setPwMsg] = useState("");
    const [savingProfile, setSavingProfile] = useState(false);
    const [savingPw, setSavingPw] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [stats, setStats] = useState({ totalXp: 0, problemsSolved: 0, testsCompleted: 0, streakDays: 0 });

    useEffect(() => {
        const u = session?.user as Record<string, unknown> | undefined;
        if (u) setProfile({ name: (u.name as string) ?? "", college: (u.college as string) ?? "", branch: (u.branch as string) ?? "", year: (u.year as string) ?? "", image: (u.image as string) ?? null });
        fetch("/api/progress").then(r => r.json()).then(d => { if (d.stats) setStats(d.stats); }).catch(() => { });
    }, [session]);

    const saveProfile = async () => {
        setSavingProfile(true);
        setProfileMsg("");
        try {
            const res = await fetch("/api/user/update-profile", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(profile) });
            const d = await res.json();
            if (res.ok) { setProfileMsg("✓ Profile updated!"); await update(); }
            else setProfileMsg("✗ " + (d.error || "Update failed"));
        } catch { setProfileMsg("✗ Something went wrong"); }
        setSavingProfile(false);
        setTimeout(() => setProfileMsg(""), 3000);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setProfile(p => ({ ...p, image: reader.result as string }));
        };
        reader.readAsDataURL(file);
    };

    const changePassword = async () => {
        if (passwords.new !== passwords.confirm) { setPwMsg("✗ Passwords don't match"); return; }
        if (passwords.new.length < 8) { setPwMsg("✗ Password must be at least 8 characters"); return; }
        setSavingPw(true);
        try {
            const res = await fetch("/api/user/change-password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currentPassword: passwords.current, newPassword: passwords.new }) });
            const d = await res.json();
            setPwMsg(res.ok ? "✓ Password changed!" : "✗ " + (d.error || "Failed"));
            if (res.ok) setPasswords({ current: "", new: "", confirm: "" });
        } catch { setPwMsg("✗ Something went wrong"); }
        setSavingPw(false);
        setTimeout(() => setPwMsg(""), 3000);
    };

    const exportData = async () => {
        const res = await fetch("/api/progress");
        const d = await res.json();
        const blob = new Blob([JSON.stringify(d, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "skillforge_data.json"; a.click();
        URL.revokeObjectURL(url);
    };

    const deleteAccount = async () => {
        if (deleteConfirm !== session?.user?.email) return;
        const res = await fetch("/api/user/delete", { method: "DELETE" });
        if (res.ok) { await signOut({ callbackUrl: "/" }); }
    };

    const name = session?.user?.name ?? "User";
    const level = getLevel(stats.totalXp);
    const inputClass = "w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all";
    const inputStyle = { background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" };

    return (
        <div className="max-w-2xl space-y-6">
            {/* Profile */}
            <div className="card-static p-6 rounded-xl">
                <div className="flex items-center gap-4 mb-5">
                    <div className="relative group">
                        {profile.image ? (
                            <img src={profile.image} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-[var(--accent-cyan)]" />
                        ) : (
                            <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-[var(--glow-blue)]" style={{ background: nameToColor(name) }}>
                                {initials(name)}
                            </div>
                        )}
                        <label className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                            <span className="text-xs text-white font-medium">Edit</span>
                            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                        </label>
                    </div>
                    <div>
                        <div className="text-lg font-bold" style={{ fontFamily: "Inter, sans-serif" }}>{name}</div>
                        <div className="text-sm" style={{ color: "var(--accent-cyan)" }}>Level {level} · {stats.totalXp} XP</div>
                    </div>
                </div>
                <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-secondary)" }}>PROFILE</h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                    {[
                        { k: "name", label: "Full Name" },
                        { k: "college", label: "College" },
                        { k: "branch", label: "Branch" },
                        { k: "year", label: "Year" },
                    ].map(({ k, label }) => (
                        <div key={k}>
                            <label className="block text-xs font-medium mb-1" style={{ color: "var(--text-secondary)" }}>{label}</label>
                            <input className={inputClass} style={inputStyle} value={(profile as Record<string, string>)[k]}
                                onChange={e => setProfile(p => ({ ...p, [k]: e.target.value }))} />
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={saveProfile} disabled={savingProfile} className="btn-primary px-5 py-2 text-sm flex items-center gap-1.5">
                        {savingProfile ? <><Loader2 size={13} className="animate-spin-slow" /> Saving...</> : "Save Changes"}
                    </button>
                    {profileMsg && <span className="text-xs" style={{ color: profileMsg.startsWith("✓") ? "var(--accent-green)" : "var(--accent-red)" }}>{profileMsg}</span>}
                </div>
            </div>

            {/* Security */}
            <div className="card-static p-6 rounded-xl">
                <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-secondary)" }}>SECURITY</h3>
                <div className="space-y-3 mb-4">
                    {[["current", "Current Password"], ["new", "New Password"], ["confirm", "Confirm Password"]].map(([k, l]) => (
                        <div key={k}>
                            <label className="block text-xs font-medium mb-1" style={{ color: "var(--text-secondary)" }}>{l}</label>
                            <input type="password" className={inputClass} style={inputStyle} value={(passwords as Record<string, string>)[k]}
                                onChange={e => setPasswords(p => ({ ...p, [k]: e.target.value }))} />
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={changePassword} disabled={savingPw} className="btn-primary px-5 py-2 text-sm">Change Password</button>
                    {pwMsg && <span className="text-xs" style={{ color: pwMsg.startsWith("✓") ? "var(--accent-green)" : "var(--accent-red)" }}>{pwMsg}</span>}
                </div>
            </div>

            {/* My Progress */}
            <div className="card-static p-6 rounded-xl">
                <h3 className="text-sm font-semibold mb-4" style={{ color: "var(--text-secondary)" }}>MY PROGRESS</h3>
                <div className="grid grid-cols-2 gap-3">
                    {[
                        { label: "Total XP", value: stats.totalXp.toLocaleString() },
                        { label: "Current Level", value: level },
                        { label: "Problems Solved", value: stats.problemsSolved },
                        { label: "Tests Completed", value: stats.testsCompleted },
                    ].map(({ label, value }) => (
                        <div key={label} className="p-3 rounded-lg" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                            <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{label}</div>
                            <div className="text-xl font-bold gradient-text">{value}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Export */}
            <div className="card-static p-5 rounded-xl flex items-center justify-between">
                <div>
                    <div className="font-semibold text-sm mb-0.5" style={{ color: "var(--text-primary)" }}>Export My Data</div>
                    <div className="text-xs" style={{ color: "var(--text-secondary)" }}>Download all your submissions, test results, and activity as JSON</div>
                </div>
                <button onClick={exportData} className="btn-secondary flex items-center gap-1.5 px-4 py-2 text-sm">
                    <Download size={14} /> Export
                </button>
            </div>

            {/* Danger Zone */}
            <div className="card-static p-5 rounded-xl" style={{ borderColor: "rgba(255,69,69,0.3)" }}>
                <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle size={16} style={{ color: "var(--accent-red)" }} />
                    <span className="font-semibold text-sm" style={{ color: "var(--accent-red)" }}>Danger Zone</span>
                </div>
                <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>Permanently delete your account and all data. This action cannot be undone.</p>
                <button onClick={() => setShowDeleteModal(true)} className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{ background: "rgba(255,69,69,0.12)", border: "1px solid rgba(255,69,69,0.3)", color: "var(--accent-red)" }}>
                    Delete Account
                </button>
            </div>

            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)" }}
                    onClick={() => setShowDeleteModal(false)}>
                    <div className="card-static p-6 rounded-2xl w-full max-w-sm" onClick={e => e.stopPropagation()}>
                        <AlertTriangle size={24} className="mb-3" style={{ color: "var(--accent-red)" }} />
                        <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "Inter, sans-serif" }}>Delete Account?</h3>
                        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Type your email <strong style={{ color: "var(--text-primary)" }}>{session?.user?.email}</strong> to confirm.</p>
                        <input className="w-full px-3 py-2 rounded-lg text-sm outline-none mb-4" style={inputStyle}
                            value={deleteConfirm} onChange={e => setDeleteConfirm(e.target.value)} placeholder="Your email" />
                        <button onClick={deleteAccount} disabled={deleteConfirm !== session?.user?.email}
                            className="w-full py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-40"
                            style={{ background: "var(--accent-red)", color: "white" }}>
                            Permanently Delete
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
