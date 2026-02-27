import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { users, codingSubmissions, aptitudeAttempts, typingResults, activityLog } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        const uid = session.user.id;

        const [user] = await db.select().from(users).where(eq(users.id, uid)).limit(1);
        const codingSolved = await db
            .select({ id: codingSubmissions.id })
            .from(codingSubmissions)
            .where(and(eq(codingSubmissions.userId, uid), eq(codingSubmissions.status, "accepted")));

        const aptTests = await db.select().from(aptitudeAttempts).where(eq(aptitudeAttempts.userId, uid));
        const typTests = await db.select().from(typingResults).where(eq(typingResults.userId, uid)).orderBy(desc(typingResults.completedAt)).limit(10);
        const activity = await db.select().from(activityLog).where(eq(activityLog.userId, uid));

        // Recent activity (last 5 items merged)
        const recentCoding = await db.select().from(codingSubmissions).where(eq(codingSubmissions.userId, uid)).orderBy(desc(codingSubmissions.submittedAt)).limit(5);
        const recentTyping = await db.select().from(typingResults).where(eq(typingResults.userId, uid)).orderBy(desc(typingResults.completedAt)).limit(5);
        const recentApt = await db.select().from(aptitudeAttempts).where(eq(aptitudeAttempts.userId, uid)).orderBy(desc(aptitudeAttempts.attemptedAt)).limit(5);

        const recentActivity = [
            ...recentCoding.map(s => ({ type: "coding", title: s.problemTitle, status: s.status, xp: s.xpEarned, date: s.submittedAt })),
            ...recentTyping.map(t => ({ type: "typing", title: `Typing Test — ${t.wpm} WPM`, status: "completed", xp: t.xpEarned, date: t.completedAt })),
            ...recentApt.map(a => ({ type: "aptitude", title: `${a.category} Test — ${a.score}/${a.totalQuestions}`, status: "completed", xp: a.xpEarned, date: a.attemptedAt })),
        ].sort((a, b) => new Date(b.date ?? 0).getTime() - new Date(a.date ?? 0).getTime()).slice(0, 5);

        return NextResponse.json({
            user,
            stats: {
                totalXp: user?.totalXp ?? 0,
                problemsSolved: codingSolved.length,
                testsCompleted: aptTests.length,
                streakDays: user?.streakDays ?? 0,
            },
            activity,
            recentActivity,
            typingHistory: typTests.map(t => ({ wpm: t.wpm, date: t.completedAt })),
        });
    } catch (error) {
        console.error("Progress API error:", error);
        return NextResponse.json({ error: "Failed to fetch progress" }, { status: 500 });
    }
}
