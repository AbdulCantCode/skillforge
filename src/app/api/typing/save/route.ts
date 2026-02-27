import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { typingResults } from "@/db/schema";
import { calcTypingXp } from "@/lib/utils";
import { awardXpAndLog } from "@/lib/db-utils";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const { wpm, accuracy, duration, mode } = await request.json();
        const xp = calcTypingXp(wpm);

        await db.insert(typingResults).values({
            userId: session.user.id,
            wpm,
            accuracy,
            duration,
            mode: mode || "words",
            xpEarned: xp,
        });

        await awardXpAndLog(session.user.id, xp);

        return NextResponse.json({ xp, message: `${wpm} WPM! You earned ${xp} XP.` });
    } catch (error) {
        console.error("Typing save error:", error);
        return NextResponse.json({ error: "Failed to save typing result" }, { status: 500 });
    }
}
