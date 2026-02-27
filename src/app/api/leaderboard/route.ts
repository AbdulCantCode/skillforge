import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        const allUsers = await db.select({
            id: users.id,
            name: users.name,
            college: users.college,
            totalXp: users.totalXp,
            createdAt: users.createdAt,
        }).from(users).orderBy();
        return NextResponse.json({ users: allUsers });
    } catch (error) {
        console.error("Leaderboard error:", error);
        return NextResponse.json({ error: "Failed to fetch leaderboard" }, { status: 500 });
    }
}
