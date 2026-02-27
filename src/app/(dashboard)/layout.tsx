"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

const pageTitles: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/coding": "Coding Practice",
    "/aptitude": "Aptitude Tests",
    "/communication": "Communication Skills",
    "/resume": "Resume Builder",
    "/interview": "Mock Interview",
    "/typing": "Typing Test",
    "/certifications": "Certifications",
    "/leaderboard": "Leaderboard",
    "/settings": "Settings",
};

import { Providers } from "@/components/Providers";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();
    const title = pageTitles[pathname] ?? "SkillForge";

    return (
        <Providers>
            <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg-primary)" }}>
                {/* Desktop sidebar */}
                <div className="hidden lg:flex flex-shrink-0">
                    <Sidebar />
                </div>

                {/* Mobile overlay */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-50 lg:hidden flex">
                        <div className="flex-shrink-0 w-64">
                            <Sidebar onClose={() => setSidebarOpen(false)} />
                        </div>
                        <div className="flex-1 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
                    </div>
                )}

                {/* Main content */}
                <div className="flex flex-col flex-1 overflow-hidden">
                    <Topbar title={title} onMenuClick={() => setSidebarOpen(true)} />
                    <main className="flex-1 overflow-y-auto p-6">
                        {children}
                    </main>
                </div>
            </div>
        </Providers>
    );
}
