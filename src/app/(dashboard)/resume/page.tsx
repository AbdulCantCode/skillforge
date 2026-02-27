"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import type { ResumeData } from "@/types";
import { Loader2, Download, Sparkles, Plus, Trash2 } from "lucide-react";

const empty: ResumeData = {
    personalInfo: { name: "", email: "", phone: "", linkedin: "", github: "", location: "" },
    summary: "",
    education: [],
    experience: [],
    projects: [],
    skills: [],
    certifications: [],
};

const templates = [
    { id: "modern", label: "Modern", desc: "Clean with colored header" },
    { id: "classic", label: "Classic", desc: "Traditional single-column" },
    { id: "creative", label: "Creative", desc: "Two-column with sidebar" },
];

export default function ResumePage() {
    const [data, setData] = useState<ResumeData>(empty);
    const [tab, setTab] = useState(0);
    const [template, setTemplate] = useState("modern");
    const [aiScore, setAiScore] = useState<number | null>(null);
    const [aiFeedback, setAiFeedback] = useState("");
    const [analyzing, setAnalyzing] = useState(false);
    const [skillInput, setSkillInput] = useState("");
    const previewRef = useRef<HTMLDivElement>(null);
    const saveTimeout = useRef<NodeJS.Timeout>();

    const up = (k: keyof ResumeData, v: unknown) => {
        setData(p => ({ ...p, [k]: v }));
    };

    const addItem = <T,>(key: keyof ResumeData, item: T) => {
        setData(p => ({ ...p, [key]: [...(p[key] as T[]), item] }));
    };

    const removeItem = (key: keyof ResumeData, id: string) => {
        setData(p => ({
            ...p,
            [key]: (p[key] as Array<{ id: string }>).filter((i) => i.id !== id),
        }));
    };

    const autoSave = useCallback(() => {
        clearTimeout(saveTimeout.current);
        saveTimeout.current = setTimeout(async () => {
            await fetch("/api/ai/resume", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ resumeData: data, saveOnly: true }) });
        }, 2000);
    }, [data]);

    useEffect(() => { autoSave(); }, [autoSave]);

    useEffect(() => {
        fetch("/api/progress").then(r => r.json()).then(d => {
            if (d.resume?.data) setData(d.resume.data);
            if (d.resume?.aiScore) setAiScore(d.resume.aiScore);
            if (d.resume?.aiFeedback) setAiFeedback(d.resume.aiFeedback);
        }).catch(() => { });
    }, []);

    const analyze = async () => {
        setAnalyzing(true);
        const res = await fetch("/api/ai/resume", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ resumeData: data }) });
        const d = await res.json();
        if (d.score !== undefined) setAiScore(d.score);
        if (d.feedback) setAiFeedback(d.feedback);
        setAnalyzing(false);
    };

    const downloadPdf = async () => {
        if (!previewRef.current) return;
        const { default: html2canvas } = await import("html2canvas");
        const { default: jsPDF } = await import("jspdf");
        const canvas = await html2canvas(previewRef.current, { scale: 2, backgroundColor: "#101828" });
        const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: "a4" });
        const w = pdf.internal.pageSize.getWidth();
        const h = (canvas.height * w) / canvas.width;
        pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, w, h);
        pdf.save(`${data.personalInfo.name || "resume"}_SkillForge.pdf`);
    };

    const addSkill = () => {
        const s = skillInput.trim();
        if (s && !data.skills.includes(s)) { up("skills", [...data.skills, s]); setSkillInput(""); }
    };

    const tabLabels = ["Personal Info", "Summary", "Education", "Experience", "Projects", "Skills", "Certifications"];

    const inputClass = "w-full px-3 py-2 rounded-lg text-sm outline-none transition-all";
    const inputStyle = { background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" };

    return (
        <div className="flex gap-5 h-[calc(100vh-120px)]">
            {/* Form */}
            <div className="flex-1 flex flex-col overflow-hidden card-static rounded-xl">
                {/* Tab headers */}
                <div className="flex gap-0 overflow-x-auto border-b px-2" style={{ borderColor: "var(--border)" }}>
                    {tabLabels.map((t, i) => (
                        <button key={i} onClick={() => setTab(i)}
                            className="px-3 py-3 text-xs font-medium whitespace-nowrap flex-shrink-0 border-b-2 transition-colors"
                            style={{ borderColor: tab === i ? "var(--accent-cyan)" : "transparent", color: tab === i ? "var(--accent-cyan)" : "var(--text-secondary)" }}>
                            {t}
                        </button>
                    ))}
                </div>
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                    {tab === 0 && Object.keys(data.personalInfo).map(k => (
                        <div key={k}>
                            <label className="block text-xs font-medium mb-1 capitalize" style={{ color: "var(--text-secondary)" }}>{k}</label>
                            <input className={inputClass} style={inputStyle} value={(data.personalInfo as Record<string, string>)[k]}
                                onChange={e => up("personalInfo", { ...data.personalInfo, [k]: e.target.value })} />
                        </div>
                    ))}
                    {tab === 1 && (
                        <div>
                            <label className="block text-xs font-medium mb-1" style={{ color: "var(--text-secondary)" }}>Summary ({data.summary.length}/300)</label>
                            <textarea rows={6} className={inputClass} style={{ ...inputStyle, resize: "vertical" }} value={data.summary}
                                maxLength={300} onChange={e => up("summary", e.target.value)} placeholder="Brief professional summary..." />
                        </div>
                    )}
                    {tab === 2 && (
                        <div className="space-y-4">
                            {data.education.map((e, i) => (
                                <div key={e.id} className="p-4 rounded-lg space-y-2" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                                    <div className="flex justify-end"><button onClick={() => removeItem("education", e.id)}><Trash2 size={14} style={{ color: "var(--accent-red)" }} /></button></div>
                                    {["degree", "institution", "startYear", "endYear", "cgpa"].map(f => (
                                        <input key={f} className={inputClass} style={inputStyle} placeholder={f} value={(e as Record<string, string>)[f]}
                                            onChange={ev => up("education", data.education.map((ed, j) => j === i ? { ...ed, [f]: ev.target.value } : ed))} />
                                    ))}
                                </div>
                            ))}
                            <button onClick={() => addItem("education", { id: crypto.randomUUID(), degree: "", institution: "", startYear: "", endYear: "", cgpa: "" })}
                                className="flex items-center gap-1.5 btn-secondary px-3 py-2 text-sm"><Plus size={14} /> Add Education</button>
                        </div>
                    )}
                    {tab === 3 && (
                        <div className="space-y-4">
                            {data.experience.map((e, i) => (
                                <div key={e.id} className="p-4 rounded-lg space-y-2" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                                    <div className="flex justify-end"><button onClick={() => removeItem("experience", e.id)}><Trash2 size={14} style={{ color: "var(--accent-red)" }} /></button></div>
                                    {["company", "role", "startDate", "endDate"].map(f => (
                                        <input key={f} className={inputClass} style={inputStyle} placeholder={f} value={(e as unknown as Record<string, string>)[f]}
                                            onChange={ev => up("experience", data.experience.map((ex, j) => j === i ? { ...ex, [f]: ev.target.value } : ex))} />
                                    ))}
                                    <textarea rows={3} className={inputClass} style={{ ...inputStyle, resize: "vertical" }} placeholder="Description..."
                                        value={e.description} onChange={ev => up("experience", data.experience.map((ex, j) => j === i ? { ...ex, description: ev.target.value } : ex))} />
                                </div>
                            ))}
                            <button onClick={() => addItem("experience", { id: crypto.randomUUID(), company: "", role: "", startDate: "", endDate: "", current: false, description: "" })}
                                className="flex items-center gap-1.5 btn-secondary px-3 py-2 text-sm"><Plus size={14} /> Add Experience</button>
                        </div>
                    )}
                    {tab === 4 && (
                        <div className="space-y-4">
                            {data.projects.map((p, i) => (
                                <div key={p.id} className="p-4 rounded-lg space-y-2" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                                    <div className="flex justify-end"><button onClick={() => removeItem("projects", p.id)}><Trash2 size={14} style={{ color: "var(--accent-red)" }} /></button></div>
                                    {["name", "techStack", "link"].map(f => (
                                        <input key={f} className={inputClass} style={inputStyle} placeholder={f} value={(p as Record<string, string>)[f]}
                                            onChange={ev => up("projects", data.projects.map((pr, j) => j === i ? { ...pr, [f]: ev.target.value } : pr))} />
                                    ))}
                                    <textarea rows={2} className={inputClass} style={{ ...inputStyle, resize: "vertical" }} placeholder="Description..."
                                        value={p.description} onChange={ev => up("projects", data.projects.map((pr, j) => j === i ? { ...pr, description: ev.target.value } : pr))} />
                                </div>
                            ))}
                            <button onClick={() => addItem("projects", { id: crypto.randomUUID(), name: "", techStack: "", description: "", link: "" })}
                                className="flex items-center gap-1.5 btn-secondary px-3 py-2 text-sm"><Plus size={14} /> Add Project</button>
                        </div>
                    )}
                    {tab === 5 && (
                        <div>
                            <div className="flex gap-2 mb-3">
                                <input className={inputClass} style={inputStyle} value={skillInput} onChange={e => setSkillInput(e.target.value)} onKeyDown={e => e.key === "Enter" && addSkill()} placeholder="Type skill + Enter" />
                                <button onClick={addSkill} className="btn-primary px-3 py-2 text-sm"><Plus size={14} /></button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map(s => (
                                    <span key={s} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                                        style={{ background: "rgba(0,212,255,0.12)", border: "1px solid rgba(0,212,255,0.25)", color: "var(--accent-cyan)" }}>
                                        {s} <button onClick={() => up("skills", data.skills.filter(sk => sk !== s))} className="hover:opacity-70">×</button>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    {tab === 6 && (
                        <div className="space-y-4">
                            {data.certifications.map((c, i) => (
                                <div key={c.id} className="p-4 rounded-lg space-y-2" style={{ background: "var(--bg-primary)", border: "1px solid var(--border)" }}>
                                    <div className="flex justify-end"><button onClick={() => removeItem("certifications", c.id)}><Trash2 size={14} style={{ color: "var(--accent-red)" }} /></button></div>
                                    {["name", "issuer", "date"].map(f => (
                                        <input key={f} className={inputClass} style={inputStyle} placeholder={f} value={(c as Record<string, string>)[f]}
                                            onChange={ev => up("certifications", data.certifications.map((ce, j) => j === i ? { ...ce, [f]: ev.target.value } : ce))} />
                                    ))}
                                </div>
                            ))}
                            <button onClick={() => addItem("certifications", { id: crypto.randomUUID(), name: "", issuer: "", date: "" })}
                                className="flex items-center gap-1.5 btn-secondary px-3 py-2 text-sm"><Plus size={14} /> Add Certification</button>
                        </div>
                    )}
                </div>
                {/* Actions */}
                <div className="p-3 border-t flex gap-2" style={{ borderColor: "var(--border)" }}>
                    <button onClick={analyze} disabled={analyzing} className="flex-1 btn-primary text-xs py-2 flex items-center justify-center gap-1.5">
                        {analyzing ? <><Loader2 size={12} className="animate-spin-slow" />Analyzing...</> : <><Sparkles size={12} />Analyze with AI</>}
                    </button>
                    <button onClick={downloadPdf} className="flex-1 btn-secondary text-xs py-2 flex items-center justify-center gap-1.5"><Download size={12} />Download PDF</button>
                </div>
            </div>

            {/* Preview */}
            <div className="w-96 xl:w-[480px] flex-shrink-0 card-static rounded-xl flex flex-col overflow-hidden">
                <div className="p-3 border-b flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
                    <span className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>LIVE PREVIEW</span>
                    <div className="flex gap-1">
                        {templates.map(t => (
                            <button key={t.id} onClick={() => setTemplate(t.id)}
                                className="px-2 py-1 rounded text-xs transition-colors"
                                style={{ background: template === t.id ? "rgba(0,212,255,0.15)" : "transparent", color: template === t.id ? "var(--accent-cyan)" : "var(--text-muted)" }}>
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                    <div ref={previewRef} className="text-xs leading-relaxed min-h-full p-5 rounded-lg" style={{ background: "#fff", color: "#111", fontFamily: "DM Sans, sans-serif" }}>
                        {/* Header */}
                        <div className="pb-3 mb-3" style={{ borderBottom: template === "modern" ? "3px solid #00D4FF" : "1px solid #e2e8f0" }}>
                            <div className="text-xl font-bold" style={{ color: "#0a0a0a", fontFamily: "Inter, sans-serif" }}>{data.personalInfo.name || "Your Name"}</div>
                            <div className="text-xs text-gray-500 mt-0.5">
                                {[data.personalInfo.email, data.personalInfo.phone, data.personalInfo.location].filter(Boolean).join(" · ")}
                            </div>
                            {(data.personalInfo.linkedin || data.personalInfo.github) && (
                                <div className="text-xs text-blue-600 mt-0.5">
                                    {[data.personalInfo.linkedin, data.personalInfo.github].filter(Boolean).join(" · ")}
                                </div>
                            )}
                        </div>
                        {data.summary && <div className="mb-3"><div className="font-bold text-xs mb-1 uppercase tracking-wide" style={{ color: "#00D4FF" }}>Summary</div><p className="text-gray-700 text-xs leading-relaxed">{data.summary}</p></div>}
                        {data.education.length > 0 && (
                            <div className="mb-3">
                                <div className="font-bold text-xs mb-1 uppercase tracking-wide" style={{ color: "#00D4FF" }}>Education</div>
                                {data.education.map(e => (
                                    <div key={e.id} className="mb-1.5">
                                        <div className="font-semibold">{e.degree}</div>
                                        <div className="text-gray-600">{e.institution} · {e.startYear}–{e.endYear}{e.cgpa ? ` · ${e.cgpa} CGPA` : ""}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                        {data.experience.length > 0 && (
                            <div className="mb-3">
                                <div className="font-bold text-xs mb-1 uppercase tracking-wide" style={{ color: "#00D4FF" }}>Experience</div>
                                {data.experience.map(e => (
                                    <div key={e.id} className="mb-2">
                                        <div className="font-semibold">{e.role} at {e.company}</div>
                                        <div className="text-gray-500 text-xs">{e.startDate}–{e.current ? "Present" : e.endDate}</div>
                                        <p className="text-gray-700 mt-0.5">{e.description}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        {data.projects.length > 0 && (
                            <div className="mb-3">
                                <div className="font-bold text-xs mb-1 uppercase tracking-wide" style={{ color: "#00D4FF" }}>Projects</div>
                                {data.projects.map(p => (
                                    <div key={p.id} className="mb-1.5">
                                        <div className="font-semibold">{p.name} <span className="font-normal text-gray-500">| {p.techStack}</span></div>
                                        <p className="text-gray-700">{p.description}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                        {data.skills.length > 0 && (
                            <div className="mb-3">
                                <div className="font-bold text-xs mb-1 uppercase tracking-wide" style={{ color: "#00D4FF" }}>Skills</div>
                                <div className="text-gray-700">{data.skills.join(" · ")}</div>
                            </div>
                        )}
                    </div>
                </div>
                {/* AI Score */}
                {aiScore !== null && (
                    <div className="p-4 border-t space-y-2" style={{ borderColor: "var(--border)" }}>
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold" style={{ color: "var(--text-secondary)" }}>AI SCORE</span>
                            <span className="text-lg font-black gradient-text">{aiScore}/100</span>
                        </div>
                        {aiFeedback && (
                            <div className="max-h-40 overflow-y-auto text-xs leading-relaxed whitespace-pre-line" style={{ color: "var(--text-secondary)" }}>
                                {aiFeedback.replace("SCORE: " + aiScore, "").trim()}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
