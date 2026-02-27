import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;
                try {
                    const [user] = await db
                        .select()
                        .from(users)
                        .where(eq(users.email, credentials.email as string))
                        .limit(1);
                    if (!user) return null;
                    const valid = await bcrypt.compare(credentials.password as string, user.passwordHash);
                    if (!valid) return null;
                    return {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        college: user.college,
                        branch: user.branch,
                        year: user.year,
                        image: user.image,
                        totalXp: user.totalXp,
                    };
                } catch {
                    return null;
                }
            },
        }),
    ],
    session: { strategy: "jwt" },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                const u = user as unknown as Record<string, unknown>;
                token.id = user.id;
                token.college = u.college;
                token.branch = u.branch;
                token.year = u.year;
                token.picture = u.image as string | null | undefined;
                token.totalXp = u.totalXp;
            }
            return token;
        },
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
                const su = session.user as unknown as Record<string, unknown>;
                su.college = token.college;
                su.branch = token.branch;
                su.year = token.year;
                session.user.image = token.picture as string | null | undefined;
                su.totalXp = token.totalXp;
            }
            return session;
        },
    },
    pages: {
        signIn: "/login",
        error: "/login",
    },
    secret: process.env.NEXTAUTH_SECRET,
});
