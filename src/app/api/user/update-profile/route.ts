import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        const { name, college, branch, year, image } = await request.json();
        if (!name?.trim()) return NextResponse.json({ error: "Name is required" }, { status: 400 });
        await db.update(users).set({ name, college, branch, year, image }).where(eq(users.id, session.user.id));
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Update profile error:", error);
        return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }
}
