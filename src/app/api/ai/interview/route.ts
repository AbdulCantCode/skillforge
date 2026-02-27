import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { askClaude } from "@/lib/anthropic";
import { db } from "@/db";
import { interviews } from "@/db/schema";
import { awardXpAndLog } from "@/lib/db-utils";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { interviewType, messages, userMessage, save } = await request.json();

        const userMsgCount = messages.filter((m: { role: string }) => m.role === "user").length;
        const isEnding = save || userMsgCount >= 8;

        const techSystem = `You are a professional technical interviewer at a top tech company. Ask questions about data structures, algorithms, system design, and CS fundamentals. After each answer, acknowledge it briefly then ask the next question. Keep responses concise (2-4 sentences). After exactly 8 user responses, provide: a score out of 10, overall assessment, 2 specific strengths, 2 areas to improve, and example better answers for 2 of the questions. Start with a brief intro and your first question immediately.`;

        const hrSystem = `You are a professional HR interviewer. Ask behavioral questions using STAR method, situational judgment questions, and career goal questions. After each answer, acknowledge briefly and probe or move on. After exactly 8 user responses, provide: a score out of 10, overall communication assessment, 2 strengths, 2 areas to improve, and suggested better answers for 2 questions. Start immediately with a warm intro and first question.`;

        const mixedSystem = `You are a professional interviewer conducting a mixed technical and HR interview. Alternate between technical questions (DSA, CS fundamentals) and behavioral questions. After exactly 8 user responses, provide a comprehensive score out of 10, balanced assessment, strengths and improvements for both technical and behavioral aspects. Start with a brief intro and first question.`;

        const systemPrompt = interviewType === "technical" ? techSystem : interviewType === "hr" ? hrSystem : mixedSystem;

        const allMessages = [
            ...messages,
            ...(userMessage ? [{ role: "user" as const, content: userMessage }] : []),
        ];

        let aiResponse: string;
        try {
            aiResponse = await askClaude(systemPrompt, allMessages.length > 0 ? allMessages : [{ role: "user", content: "Please start the interview." }]);
        } catch {
            aiResponse = "I'm having some technical difficulties. Let's continue — please tell me about yourself and your experience with data structures.";
        }

        let savedId: number | undefined;
        if (isEnding && session.user.id) {
            const finalMessages = [...allMessages, { role: "assistant" as const, content: aiResponse }];
            const scoreMatch = aiResponse.match(/(\d+)\s*\/\s*10/);
            const finalScore = scoreMatch ? parseInt(scoreMatch[1]) : null;

            const [saved] = await db.insert(interviews).values({
                userId: session.user.id,
                interviewType,
                messages: finalMessages,
                finalScore,
                feedback: aiResponse,
                xpEarned: 75,
            }).returning({ id: interviews.id });

            await awardXpAndLog(session.user.id, 75);
            savedId = saved.id;
        }

        return NextResponse.json({ response: aiResponse, ended: isEnding, savedId });
    } catch (error) {
        console.error("Interview AI error:", error);
        return NextResponse.json({ error: "Interview service temporarily unavailable" }, { status: 500 });
    }
}
