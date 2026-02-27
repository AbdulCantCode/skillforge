import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { askClaude } from "@/lib/anthropic";
import { db } from "@/db";
import { codingSubmissions } from "@/db/schema";
import { awardXpAndLog } from "@/lib/db-utils";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { problemTitle, language, code, testResults, problemId } = await request.json();

        const system = `You are an expert coding mentor. Analyze the submitted code and provide structured feedback. Be encouraging but honest. Format your response exactly like this:
## Assessment
[One sentence overall assessment]

## What You Did Well
- [Point 1]
- [Point 2]

## Issues Found
- [Issue 1 with explanation]
- [Issue 2 if any]

## Optimized Approach
[Describe a better approach or confirm theirs is optimal]

## Complexity
- Time: O(?)
- Space: O(?)`;

        const userMsg = `Problem: ${problemTitle}
Language: ${language}
Test Results: ${testResults || "Not run"}

Code:
\`\`\`${language}
${code}
\`\`\``;

        let feedback: string;
        let status: "accepted" | "partial" | "wrong" = "partial";
        let xp = 20;

        try {
            feedback = await askClaude(system, [{ role: "user", content: userMsg }]);
            const lower = feedback.toLowerCase();
            if (lower.includes("optimal") || lower.includes("correct") || lower.includes("well done") || lower.includes("great")) {
                status = "accepted";
                xp = 50;
            } else if (lower.includes("incorrect") || lower.includes("wrong") || lower.includes("fails")) {
                status = "wrong";
                xp = 0;
            }
        } catch {
            feedback = `Unable to get AI feedback right now. Here are some helpful resources:\n- [YouTube Tutorial](https://youtube.com/results?search_query=${encodeURIComponent(problemTitle)})\n- [GeeksforGeeks](https://geeksforgeeks.org/search/?q=${encodeURIComponent(problemTitle)})\n- [LeetCode](https://leetcode.com/problemset/)`;
        }

        await db.insert(codingSubmissions).values({
            userId: session.user.id,
            problemId: problemId || "unknown",
            problemTitle,
            language,
            code,
            status,
            aiFeedback: feedback,
            xpEarned: xp,
        });

        if (xp > 0) await awardXpAndLog(session.user.id, xp);

        return NextResponse.json({ feedback, status, xp });
    } catch (error) {
        console.error("Coding AI error:", error);
        return NextResponse.json({ error: "Failed to analyze code" }, { status: 500 });
    }
}
