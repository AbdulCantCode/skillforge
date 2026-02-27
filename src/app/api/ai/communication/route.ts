import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { askClaude } from "@/lib/anthropic";
import { awardXpAndLog } from "@/lib/db-utils";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { messages, userMessage, awardXp } = await request.json();

        const system = `You are a friendly and encouraging English communication coach. Your goals:
1. Hold a natural, engaging conversation on professional topics
2. Gently correct grammar mistakes by naturally restating the sentence correctly (e.g., "You mean 'I went' — great point!")  
3. Suggest more professional phrasing when appropriate
4. Provide encouragement and positive reinforcement
5. Keep responses concise (2-4 sentences) and conversational
6. Topics: career, interviews, workplace communication, professional English`;

        const allMessages = [
            ...messages,
            { role: "user" as const, content: userMessage },
        ];

        let response: string;
        try {
            response = await askClaude(system, allMessages);
        } catch {
            response = "I'm having a brief connection issue, but let's keep practicing! Could you tell me about your greatest professional achievement? This is a common interview question worth practicing.";
        }

        if (awardXp) {
            await awardXpAndLog(session.user.id, 25);
        } else {
            await awardXpAndLog(session.user.id, 1);
        }

        return NextResponse.json({ response });
    } catch (error) {
        console.error("Communication AI error:", error);
        return NextResponse.json({ error: "Communication coach is temporarily unavailable" }, { status: 500 });
    }
}
