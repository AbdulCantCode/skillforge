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

        const system = `You are an expert coding mentor. Analyze the submitted code and provide structured feedback. 
CRITICAL: You must include a status line at the very end of your response in this exact format:
STATUS: [ACCEPTED|PARTIAL|WRONG]

- ACCEPTED: Correct, efficient, and handles edge cases.
- PARTIAL: Logic is mostly correct but has bugs, missing edge cases, or poor efficiency.
- WRONG: Incorrect logic, empty code, or completely fails the problem.

Format your response like this:
## Assessment
[One sentence overall assessment]

## What You Did Well
- [Point 1]
- [Point 2]

## Issues Found
- [Issue 1]
- [Issue 2]

## Optimized Approach
[Describe better approach]

## Complexity
- Time: O(?)
- Space: O(?)

STATUS: [STATUS_HERE]`;

        const userMsg = `Problem: ${problemTitle}
Language: ${language}
Test Results Provided by User: ${testResults || "Not run"}

Code to Analyze:
\`\`\`${language}
${code}
\`\`\``;

        let feedback: string;
        let status: "accepted" | "partial" | "wrong" = "wrong";
        let xp = 0;

        try {
            feedback = await askClaude(system, [{ role: "user", content: userMsg }]);

            // Robust status extraction
            const statusMatch = feedback.match(/STATUS:\s*(ACCEPTED|PARTIAL|WRONG)/i);
            const extractedStatus = statusMatch ? statusMatch[1].toUpperCase() : null;

            if (extractedStatus === "ACCEPTED") {
                status = "accepted";
                xp = 50;
            } else if (extractedStatus === "PARTIAL") {
                status = "partial";
                xp = 25;
            } else {
                status = "wrong";
                xp = 0;
            }
        } catch {
            feedback = `Unable to get AI feedback right now. Please try again.`;
            status = "wrong";
            xp = 0;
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
