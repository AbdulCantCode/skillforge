"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Zap, Loader2 } from "lucide-react";

const years = ["1st Year", "2nd Year", "3rd Year", "4th Year", "5th Year"];

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState({ name: "", email: "", password: "", college: "", branch: "", year: "1st Year" });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState("");

    const set = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

    const validate = () => {
        const e: Record<string, string> = {};
        if (!form.name.trim() || form.name.length < 2) e.name = "Name must be at least 2 characters";
        if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
        if (!form.password || form.password.length < 6) e.password = "Password must be at least 6 characters";
        if (!form.college.trim()) e.college = "College name is required";
        if (!form.branch.trim()) e.branch = "Branch is required";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        setServerError("");
        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, year: form.year }),
            });
            const data = await res.json();
            if (!res.ok) { setServerError(data.error || "Registration failed"); setLoading(false); return; }
            const signInRes = await signIn("credentials", { email: form.email, password: form.password, redirect: false });
            if (signInRes?.error) { setServerError("Registered! Please sign in."); setLoading(false); return; }
            router.push("/dashboard");
            router.refresh();
        } catch {
            setServerError("Something went wrong. Please try again.");
            setLoading(false);
        }
    };

    const fields = [
        { key: "name", label: "Full Name", type: "text", placeholder: "Arjun Sharma" },
        { key: "email", label: "Email", type: "email", placeholder: "arjun@college.edu" },
        { key: "password", label: "Password", type: "password", placeholder: "Min 6 characters" },
        { key: "college", label: "College / University", type: "text", placeholder: "IIT Delhi" },
        { key: "branch", label: "Branch / Department", type: "text", placeholder: "Computer Science" },
    ];

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-12 grid-bg" style={{ background: "var(--bg-primary)" }}>
            <div className="w-full max-w-md">
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))" }}>
                        <Zap size={18} className="text-white" />
                    </div>
                    <span className="gradient-text text-2xl font-bold" style={{ fontFamily: "Inter, sans-serif" }}>SkillForge</span>
                </div>

                <div className="card-static p-8 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-1 text-center" style={{ fontFamily: "Inter, sans-serif" }}>Create your account</h2>
                    <p className="text-sm text-center mb-7" style={{ color: "var(--text-secondary)" }}>Start your placement prep journey today</p>

                    {serverError && (
                        <div className="mb-4 p-3 rounded-lg text-sm" style={{ background: "rgba(255,69,69,0.1)", border: "1px solid rgba(255,69,69,0.3)", color: "var(--accent-red)" }}>
                            {serverError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {fields.map(({ key, label, type, placeholder }) => (
                            <div key={key}>
                                <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>{label}</label>
                                <input
                                    type={type}
                                    value={(form as Record<string, string>)[key]}
                                    onChange={e => set(key, e.target.value)}
                                    placeholder={placeholder}
                                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                                    style={{
                                        background: "var(--bg-primary)",
                                        border: `1px solid ${errors[key] ? "var(--accent-red)" : "var(--border)"}`,
                                        color: "var(--text-primary)"
                                    }}
                                    onFocus={e => { if (!errors[key]) e.target.style.borderColor = "var(--accent-cyan)"; }}
                                    onBlur={e => { if (!errors[key]) e.target.style.borderColor = "var(--border)"; }}
                                />
                                {errors[key] && <p className="text-xs mt-1" style={{ color: "var(--accent-red)" }}>{errors[key]}</p>}
                            </div>
                        ))}

                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Year of Study</label>
                            <select
                                value={form.year}
                                onChange={e => set("year", e.target.value)}
                                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                                style={{ background: "var(--bg-primary)", border: "1px solid var(--border)", color: "var(--text-primary)" }}
                            >
                                {years.map(y => <option key={y} value={y}>{y}</option>)}
                            </select>
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-2">
                            {loading ? <><Loader2 size={16} className="animate-spin-slow" /> Creating account...</> : "Create Account →"}
                        </button>
                    </form>

                    <p className="text-sm text-center mt-5" style={{ color: "var(--text-secondary)" }}>
                        Already have an account?{" "}
                        <Link href="/login" className="font-semibold" style={{ color: "var(--accent-cyan)" }}>Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
