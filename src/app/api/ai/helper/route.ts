import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { askClaude } from "@/lib/anthropic";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { messages, userMessage } = await request.json();

        const system = `You are a helpful AI assistant for SkillForge, an AI-powered placement prep platform. 
Your goal is to help users navigate the site and answer general questions about placement prep.

Site Map:
- Dashboard: Overview of progress, XP, and recent activity.
- Coding: Practice DSA problems with AI feedback.
- Aptitude: Practice logical, quantitative, and verbal reasoning.
- Communication Skills: Practice English speaking and professional conversation.
- Resume Builder: Create a resume and get AI suggestions.
- Mock Interview: AI-led interview practice for specific roles.
- Typing Test: Improve words-per-minute speed.
- Certifications: View earned certifications.
- Leaderboard: Compete with other students.

Be concise, professional, and encouraging. Use formatting like bullet points when helpful.`;

        const allMessages = [
            ...messages,
            { role: "user" as const, content: userMessage },
        ];

        try {
            const response = await askClaude(system, allMessages);
            return NextResponse.json({ response });
        } catch (e) {
            console.error("Helper AI Error:", e);
            return NextResponse.json({
                response: "I'm here to help! I'm having a brief connection issue, but you can navigate using the sidebar on the left to explore Coding, Aptitude, or Communication practice."
            });
        }
    } catch (error) {
        console.error("AI Helper route error:", error);
        return NextResponse.json({ error: "Helper unavailable" }, { status: 500 });
    }
}
