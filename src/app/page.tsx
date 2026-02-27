import Link from "next/link";
import { Code2, Brain, MessageSquare, FileText, Video, Keyboard, Zap, Star } from "lucide-react";

export default function LandingPage() {
  const features = [
    { icon: Code2, title: "Coding Practice", desc: "20+ DSA problems across all difficulty levels with AI code review and personalized feedback.", color: "var(--accent-cyan)" },
    { icon: Brain, title: "Aptitude Tests", desc: "Timed tests in quantitative, logical reasoning, and verbal ability with detailed explanations.", color: "var(--accent-purple)" },
    { icon: Video, title: "Mock Interviews", desc: "Realistic AI-powered interviews for technical and HR rounds with scored feedback.", color: "var(--accent-green)" },
    { icon: FileText, title: "Resume Builder", desc: "Live preview resume builder with 3 templates and AI scoring with actionable improvements.", color: "var(--accent-orange)" },
    { icon: Keyboard, title: "Typing Speed Test", desc: "Monkeytype-style tests measuring WPM and accuracy with historical progress tracking.", color: "#a78bfa" },
    { icon: MessageSquare, title: "AI Feedback", desc: "Every module powered by Claude AI — personalized, instant analysis of your performance.", color: "#34d399" },
  ];

  const steps = [
    { n: "01", title: "Create Your Account", desc: "Sign up free with your college email. No credit card required." },
    { n: "02", title: "Practice All Modules", desc: "Work through coding problems, take tests, build your resume, practice typing." },
    { n: "03", title: "Get AI Feedback & Level Up", desc: "Earn XP, unlock certificates, and track your readiness on the leaderboard." },
  ];

  return (
    <div style={{ background: "var(--bg-primary)" }} className="min-h-screen grid-bg">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))" }}>
            <Zap size={16} className="text-white" />
          </div>
          <span className="gradient-text text-xl font-bold" style={{ fontFamily: "Inter, sans-serif" }}>SkillForge</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="btn-secondary text-sm px-4 py-2">Sign In</Link>
          <Link href="/register" className="btn-primary text-sm px-4 py-2">Start Free</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 md:py-36 overflow-hidden">
        {/* Animated radial gradient */}
        <div className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,212,255,0.08) 0%, transparent 70%)",
            animation: "float 8s ease-in-out infinite",
          }} />
        <div className="animate-fade-in-up stagger-1">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.2)", color: "var(--accent-cyan)" }}>
            <Star size={12} /> AI-Powered Placement Preparation
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 animate-fade-in-up stagger-2"
          style={{ fontFamily: "Inter, sans-serif" }}>
          Forge Your Path to{" "}
          <span className="gradient-text">Placement Success</span>
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-10 animate-fade-in-up stagger-3" style={{ color: "var(--text-secondary)" }}>
          The all-in-one AI platform for college students — master coding, aptitude, communication, and interviews before your placement season begins.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-4">
          <Link href="/register" className="btn-primary px-8 py-3 text-base rounded-lg">
            Start for Free →
          </Link>
          <Link href="/login" className="btn-secondary px-8 py-3 text-base rounded-lg">
            Sign In
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 md:px-12 py-8">
        <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Problems", value: "20+" },
            { label: "AI-Powered", value: "✦" },
            { label: "Modules", value: "8" },
            { label: "Free Forever", value: "∞" },
          ].map((s, i) => (
            <div key={i} className="card text-center p-5 animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="text-3xl font-black mb-1 gradient-text" style={{ fontFamily: "Inter, sans-serif" }}>{s.value}</div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 md:px-12 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
          Everything You Need to <span className="gradient-text">Get Placed</span>
        </h2>
        <p className="text-center mb-12" style={{ color: "var(--text-secondary)" }}>
          Comprehensive practice modules powered by Claude AI
        </p>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc, color }, i) => (
            <div key={i} className={`card p-6 cursor-pointer animate-fade-in-up stagger-${i + 1}`}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ background: `${color}20` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <h3 className="text-base font-bold mb-2" style={{ fontFamily: "Inter, sans-serif" }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 md:px-12 py-16" style={{ background: "var(--bg-secondary)" }}>
        <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
          How It <span className="gradient-text">Works</span>
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-5xl font-black mb-4 gradient-text" style={{ fontFamily: "Inter, sans-serif", opacity: 0.4 }}>{s.n}</div>
              <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "Inter, sans-serif" }}>{s.title}</h3>
              <p style={{ color: "var(--text-secondary)" }} className="text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 py-20 text-center">
        <h2 className="text-4xl font-black mb-6" style={{ fontFamily: "Inter, sans-serif" }}>
          Ready to <span className="gradient-text">Get Placed?</span>
        </h2>
        <Link href="/register" className="btn-primary px-10 py-4 text-lg rounded-xl inline-block">
          Start Practicing — It&apos;s Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="px-6 md:px-12 py-8 border-t flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-2">
          <Zap size={16} style={{ color: "var(--accent-cyan)" }} />
          <span className="font-bold text-sm gradient-text">SkillForge</span>
          <span className="text-xs ml-2" style={{ color: "var(--text-muted)" }}>AI Placement Prep Platform</span>
        </div>
        <div className="flex gap-6">
          {["Dashboard", "Coding", "Aptitude", "Resume"].map(l => (
            <Link key={l} href="/login" className="text-xs transition-colors hover:text-[#00D4FF]" style={{ color: "var(--text-muted)" }}>
              {l}
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
