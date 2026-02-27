import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { aptitudeAttempts } from "@/db/schema";
import { calcAptitudeXp } from "@/lib/utils";
import { awardXpAndLog } from "@/lib/db-utils";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { category, score, totalQuestions, timeTaken } = await request.json();
        const xp = calcAptitudeXp(score, totalQuestions);

        await db.insert(aptitudeAttempts).values({
            userId: session.user.id,
            category,
            score,
            totalQuestions,
            timeTaken,
            xpEarned: xp,
        });

        if (xp > 0) await awardXpAndLog(session.user.id, xp);

        return NextResponse.json({ xp, message: `Great job! You earned ${xp} XP.` });
    } catch (error) {
        console.error("Aptitude submit error:", error);
        return NextResponse.json({ error: "Failed to save result" }, { status: 500 });
    }
}
