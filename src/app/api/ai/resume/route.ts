import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { askClaude } from "@/lib/anthropic";
import { db } from "@/db";
import { resumes } from "@/db/schema";
import { awardXpAndLog } from "@/lib/db-utils";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { resumeData } = await request.json();

        const system = `You are an expert resume reviewer and career coach. Analyze the provided resume data and respond in this EXACT format:

SCORE: [number between 0-100]

## Key Strengths
- [Strength 1]
- [Strength 2]
- [Strength 3]

## Areas for Improvement
- [Area 1]
- [Area 2]
- [Area 3]

## Section-by-Section Suggestions

**Personal Info**: [specific feedback]
**Summary**: [specific feedback]
**Education**: [specific feedback]
**Experience**: [specific feedback]
**Projects**: [specific feedback]
**Skills**: [specific feedback]

Be specific, actionable, and encouraging.`;

        let feedback: string;
        let score = 50;

        try {
            feedback = await askClaude(system, [{ role: "user", content: `Please analyze this resume:\n${JSON.stringify(resumeData, null, 2)}` }]);
            const scoreMatch = feedback.match(/SCORE:\s*(\d+)/);
            if (scoreMatch) score = parseInt(scoreMatch[1]);
        } catch {
            feedback = "SCORE: 60\n\n## Key Strengths\n- Resume submitted successfully\n- Please check external resources for detailed feedback\n\n## Resources\n- [Resume Tips](https://www.linkedin.com/learning/)\n- [GeeksforGeeks Resume Guide](https://geeksforgeeks.org/)";
        }

        await db
            .insert(resumes)
            .values({ userId: session.user.id, data: resumeData, aiScore: score, aiFeedback: feedback })
            .onConflictDoUpdate({
                target: [resumes.userId],
                set: { aiScore: score, aiFeedback: feedback, updatedAt: new Date() },
            });

        await awardXpAndLog(session.user.id, 30);

        return NextResponse.json({ score, feedback });
    } catch (error) {
        console.error("Resume AI error:", error);
        return NextResponse.json({ error: "Resume analysis failed" }, { status: 500 });
    }
}
