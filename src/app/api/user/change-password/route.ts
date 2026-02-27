import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        const { currentPassword, newPassword } = await request.json();
        if (!currentPassword || !newPassword) return NextResponse.json({ error: "All fields required" }, { status: 400 });
        if (newPassword.length < 8) return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
        const [user] = await db.select().from(users).where(eq(users.id, session.user.id)).limit(1);
        if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
        const valid = await bcrypt.compare(currentPassword, user.passwordHash);
        if (!valid) return NextResponse.json({ error: "Current password is incorrect" }, { status: 400 });
        const newHash = await bcrypt.hash(newPassword, 12);
        await db.update(users).set({ passwordHash: newHash }).where(eq(users.id, session.user.id));
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Change password error:", error);
        return NextResponse.json({ error: "Failed to change password" }, { status: 500 });
    }
}
