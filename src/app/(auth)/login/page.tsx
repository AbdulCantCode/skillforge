"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Zap, Eye, EyeOff, Loader2 } from "lucide-react";

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState("");
    const [showPass, setShowPass] = useState(false);

    const validate = () => {
        const e: Record<string, string> = {};
        if (!form.email) e.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
        if (!form.password) e.password = "Password is required";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const submit = async (email: string, password: string) => {
        setLoading(true);
        setServerError("");
        const res = await signIn("credentials", { email, password, redirect: false });
        setLoading(false);
        if (res?.error) { setServerError("Invalid email or password."); return; }
        router.push("/dashboard");
        router.refresh();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        await submit(form.email, form.password);
    };

    const demoLogin = () => submit("demo@skillforge.com", "demo1234");

    return (
        <div className="min-h-screen flex items-center justify-center px-4 grid-bg" style={{ background: "var(--bg-primary)" }}>
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                        style={{ background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))" }}>
                        <Zap size={18} className="text-white" />
                    </div>
                    <span className="gradient-text text-2xl font-bold" style={{ fontFamily: "Inter, sans-serif" }}>SkillForge</span>
                </div>

                <div className="card-static p-8 rounded-2xl">
                    <h2 className="text-2xl font-bold mb-2 text-center" style={{ fontFamily: "Inter, sans-serif" }}>Welcome back</h2>
                    <p className="text-sm text-center mb-8" style={{ color: "var(--text-secondary)" }}>Sign in to your account to continue</p>

                    {serverError && (
                        <div className="mb-4 p-3 rounded-lg text-sm" style={{ background: "rgba(255,69,69,0.1)", border: "1px solid rgba(255,69,69,0.3)", color: "var(--accent-red)" }}>
                            {serverError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Email</label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                                placeholder="you@college.edu"
                                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                                style={{
                                    background: "var(--bg-primary)", border: `1px solid ${errors.email ? "var(--accent-red)" : "var(--border)"}`,
                                    color: "var(--text-primary)"
                                }}
                                onFocus={e => { if (!errors.email) e.target.style.borderColor = "var(--accent-cyan)"; }}
                                onBlur={e => { if (!errors.email) e.target.style.borderColor = "var(--border)"; }}
                            />
                            {errors.email && <p className="text-xs mt-1" style={{ color: "var(--accent-red)" }}>{errors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--text-secondary)" }}>Password</label>
                            <div className="relative">
                                <input
                                    type={showPass ? "text" : "password"}
                                    value={form.password}
                                    onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                                    placeholder="••••••••"
                                    className="w-full px-3 py-2.5 pr-10 rounded-lg text-sm outline-none transition-all"
                                    style={{
                                        background: "var(--bg-primary)", border: `1px solid ${errors.password ? "var(--accent-red)" : "var(--border)"}`,
                                        color: "var(--text-primary)"
                                    }}
                                    onFocus={e => { if (!errors.password) e.target.style.borderColor = "var(--accent-cyan)"; }}
                                    onBlur={e => { if (!errors.password) e.target.style.borderColor = "var(--border)"; }}
                                />
                                <button type="button" onClick={() => setShowPass(!showPass)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-muted)" }}>
                                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-xs mt-1" style={{ color: "var(--accent-red)" }}>{errors.password}</p>}
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                            {loading ? <><Loader2 size={16} className="animate-spin-slow" /> Signing in...</> : "Sign In"}
                        </button>
                    </form>

                    <div className="my-4 flex items-center gap-3">
                        <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>or</span>
                        <div className="flex-1 h-px" style={{ background: "var(--border)" }} />
                    </div>

                    <button onClick={demoLogin} disabled={loading}
                        className="btn-secondary w-full py-2.5 text-sm">
                        ✦ Try Demo Account
                    </button>

                    <p className="text-sm text-center mt-6" style={{ color: "var(--text-secondary)" }}>
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="font-semibold transition-colors" style={{ color: "var(--accent-cyan)" }}>
                            Register free
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
