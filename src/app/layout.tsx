import type { Metadata } from "next";
import "./globals.css";
import AiHelper from "@/components/layout/AiHelper";

export const metadata: Metadata = {
  title: "SkillForge — AI Placement Prep Platform",
  description: "Master coding, aptitude, and communication skills with AI-powered practice. Built for placement success.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative bg-[var(--bg-primary)] min-h-screen">
        {/* Ambient Background Glows */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[var(--accent-cyan)] opacity-20 blur-[150px] rounded-full mix-blend-screen mix-blend-color-dodge"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[var(--accent-purple)] opacity-20 blur-[150px] rounded-full mix-blend-screen mix-blend-color-dodge"></div>
        </div>

        {children}
        <AiHelper />
      </body>
    </html>
  );
}
