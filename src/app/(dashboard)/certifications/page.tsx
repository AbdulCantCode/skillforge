"use client";
import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { CheckCircle, Lock, Download, Loader2 } from "lucide-react";

const certs = [
    { id: "coding", module: "Coding Practice", icon: "💻", req: "Submit 10+ accepted solutions", color: "var(--accent-cyan)" },
    { id: "aptitude", module: "Aptitude Tests", icon: "🧠", req: "Complete 3 tests with 60%+ score", color: "var(--accent-purple)" },
    { id: "communication", module: "Communication", icon: "🗣️", req: "Have 5+ AI chat exchanges", color: "var(--accent-green)" },
    { id: "typing", module: "Typing Speed", icon: "⌨️", req: "Achieve 40+ WPM with 90%+ accuracy", color: "var(--accent-orange)" },
    { id: "interview", module: "Mock Interview", icon: "🎯", req: "Complete 2 full interviews", color: "#a78bfa" },
    { id: "resume", module: "Resume Builder", icon: "📄", req: "Achieve AI resume score of 70+", color: "#34d399" },
];

export default function CertificationsPage() {
    const { data: session } = useSession();
    const [unlocked, setUnlocked] = useState<string[]>([]);
    const [downloading, setDownloading] = useState<string | null>(null);
    const certRefs = useRef<Record<string, HTMLDivElement | null>>({});

    useEffect(() => {
        if (!session?.user?.id) return;
        fetch("/api/progress").then(r => r.json()).then(d => {
            const u: string[] = [];
            if ((d.stats?.problemsSolved ?? 0) >= 10) u.push("coding");
            if ((d.aptitudeAttempts ?? []).filter((a: { score: number; totalQuestions: number }) => a.score / a.totalQuestions >= 0.6).length >= 3) u.push("aptitude");
            if ((d.resume?.aiScore ?? 0) >= 70) u.push("resume");
            if ((d.interviews ?? []).length >= 2) u.push("interview");
            const typingBests = d.typingHistory ?? [];
            if (typingBests.some((t: { wpm: number }) => t.wpm >= 40)) u.push("typing");
            setUnlocked(u);
        }).catch(() => { });
    }, [session]);

    const downloadCert = async (certId: string, moduleName: string) => {
        const el = certRefs.current[certId];
        if (!el) return;
        setDownloading(certId);
        try {
            el.style.display = "flex";
            const { default: html2canvas } = await import("html2canvas");
            const { default: jsPDF } = await import("jspdf");
            const canvas = await html2canvas(el, { scale: 2, backgroundColor: "#080D1A" });
            const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [800, 560] });
            pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, 800, 560);
            pdf.save(`${session?.user?.name ?? "User"}_${moduleName}_Certificate.pdf`);
            el.style.display = "none";
        } catch (e) { console.error(e); }
        setDownloading(null);
    };

    const userName = session?.user?.name ?? "Student";
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <h2 className="text-3xl font-bold mb-1" style={{ fontFamily: "Inter, sans-serif" }}>Certifications</h2>
                <p style={{ color: "var(--text-secondary)" }} className="text-sm">Unlock certificates by meeting the requirements in each module.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certs.map(cert => {
                    const isUnlocked = unlocked.includes(cert.id);
                    return (
                        <div key={cert.id} className="card p-5">
                            <div className="flex items-start gap-4">
                                <span className="text-3xl">{cert.icon}</span>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between mb-1">
                                        <h3 className="font-bold" style={{ fontFamily: "Inter, sans-serif" }}>{cert.module}</h3>
                                        {isUnlocked
                                            ? <CheckCircle size={18} style={{ color: "var(--accent-green)" }} />
                                            : <Lock size={16} style={{ color: "var(--text-muted)" }} />}
                                    </div>
                                    <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>{cert.req}</p>
                                    <div className="h-1.5 rounded-full mb-3" style={{ background: "var(--border)" }}>
                                        <div className="h-full rounded-full" style={{ width: isUnlocked ? "100%" : "40%", background: `linear-gradient(90deg, ${cert.color}, ${cert.color}88)`, transition: "width 0.5s" }} />
                                    </div>
                                    {isUnlocked ? (
                                        <button onClick={() => downloadCert(cert.id, cert.module)}
                                            disabled={downloading === cert.id}
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium w-full justify-center transition-colors"
                                            style={{ background: "rgba(16,245,135,0.12)", border: "1px solid rgba(16,245,135,0.25)", color: "var(--accent-green)" }}>
                                            {downloading === cert.id ? <><Loader2 size={12} className="animate-spin-slow" /> Generating...</> : <><Download size={12} /> Download Certificate</>}
                                        </button>
                                    ) : (
                                        <div className="text-xs px-3 py-1.5 rounded-lg text-center" style={{ background: "var(--bg-primary)", color: "var(--text-muted)" }}>
                                            🔒 Complete requirements to unlock
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Hidden Certificate Elements for PDF generation */}
            {certs.map(cert => (
                <div
                    key={cert.id}
                    ref={el => { certRefs.current[cert.id] = el; }}
                    style={{
                        display: "none", width: 800, height: 560, background: "linear-gradient(135deg, #080D1A 0%, #0D1525 50%, #080D1A 100%)",
                        border: "3px solid #00D4FF", borderRadius: 16, position: "fixed", top: -9999, left: -9999,
                        flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 40, textAlign: "center",
                        fontFamily: "DM Sans, sans-serif"
                    }}>
                    <div style={{ border: "1px solid rgba(0,212,255,0.5)", borderRadius: 10, padding: 30, width: "100%", boxSizing: "border-box" }}>
                        <div style={{ fontSize: 28, fontWeight: 800, color: "#00D4FF", fontFamily: "Inter, sans-serif", marginBottom: 8 }}>⚡ SkillForge</div>
                        <div style={{ fontSize: 11, color: "#94A3B8", marginBottom: 24, letterSpacing: 2 }}>AI PLACEMENT PREPARATION PLATFORM</div>
                        <div style={{ fontSize: 18, color: "#94A3B8", marginBottom: 8 }}>Certificate of Completion</div>
                        <div style={{ fontSize: 13, color: "#94A3B8", marginBottom: 4 }}>This certifies that</div>
                        <div style={{ fontSize: 36, fontWeight: 800, background: "linear-gradient(135deg, #00D4FF, #10F587)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", fontFamily: "Inter, sans-serif", margin: "12px 0" }}>{userName}</div>
                        <div style={{ fontSize: 13, color: "#94A3B8", marginBottom: 4 }}>has successfully completed</div>
                        <div style={{ fontSize: 22, fontWeight: 700, color: "#F0F4FF", fontFamily: "Inter, sans-serif", marginBottom: 16 }}>{cert.module}</div>
                        <div style={{ fontSize: 11, color: "#475569", marginBottom: 28 }}>Issued on {today} · ID: SF-{Date.now().toString(36).toUpperCase()}</div>
                        <div style={{ display: "flex", justifyContent: "space-around" }}>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ width: 80, borderBottom: "1px solid rgba(0,212,255,0.4)", marginBottom: 4 }} />
                                <div style={{ fontSize: 10, color: "#475569" }}>Platform Director</div>
                            </div>
                            <div style={{ textAlign: "center" }}>
                                <div style={{ width: 80, borderBottom: "1px solid rgba(0,212,255,0.4)", marginBottom: 4 }} />
                                <div style={{ fontSize: 10, color: "#475569" }}>AI Instructor</div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
