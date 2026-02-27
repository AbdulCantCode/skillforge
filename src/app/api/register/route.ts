import { NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, password, college, branch, year } = body;

        if (!name || !email || !password || !college || !branch || !year) {
            return NextResponse.json({ error: "All fields are required" }, { status: 400 });
        }
        if (password.length < 6) {
            return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 });
        }

        const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
        if (existing.length > 0) {
            return NextResponse.json({ error: "An account with this email already exists" }, { status: 409 });
        }

        const passwordHash = await bcrypt.hash(password, 12);
        const [user] = await db
            .insert(users)
            .values({ name, email, passwordHash, college, branch, year })
            .returning({ id: users.id, name: users.name, email: users.email });

        return NextResponse.json({ user }, { status: 201 });
    } catch (error) {
        console.error("Register error:", error);
        return NextResponse.json({ error: "Registration failed. Please try again." }, { status: 500 });
    }
}
