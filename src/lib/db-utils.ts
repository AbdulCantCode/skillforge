import { db } from "@/db";
import { activityLog, users } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

/** Updates user XP and upserts activity log */
export async function awardXpAndLog(userId: string, xp: number) {
    const today = new Date().toISOString().split("T")[0];
    await Promise.all([
        db
            .update(users)
            .set({ totalXp: sql`${users.totalXp} + ${xp}`, lastActive: new Date() })
            .where(eq(users.id, userId)),
        db
            .insert(activityLog)
            .values({ userId, date: today, activityCount: 1 })
            .onConflictDoUpdate({
                target: [activityLog.userId, activityLog.date],
                set: { activityCount: sql`${activityLog.activityCount} + 1` },
            }),
    ]);
}
