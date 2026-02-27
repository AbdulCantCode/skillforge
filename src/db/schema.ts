import { pgTable, text, integer, timestamp, real, unique, serial, json } from "drizzle-orm/pg-core";

// ─── Users ────────────────────────────────────────────────────────────────────
export const users = pgTable("users", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    college: text("college").notNull().default(""),
    branch: text("branch").notNull().default(""),
    year: text("year").notNull().default("1"),
    image: text("image"),
    totalXp: integer("total_xp").notNull().default(0),
    streakDays: integer("streak_days").notNull().default(0),
    lastActive: timestamp("last_active").defaultNow(),
    createdAt: timestamp("created_at").defaultNow(),
});

// ─── Coding Submissions ───────────────────────────────────────────────────────
export const codingSubmissions = pgTable("coding_submissions", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    problemId: text("problem_id").notNull(),
    problemTitle: text("problem_title").notNull(),
    language: text("language").notNull(),
    code: text("code").notNull(),
    status: text("status").notNull(), // "accepted" | "wrong" | "partial"
    aiFeedback: text("ai_feedback"),
    xpEarned: integer("xp_earned").notNull().default(0),
    submittedAt: timestamp("submitted_at").defaultNow(),
});

// ─── Aptitude Attempts ────────────────────────────────────────────────────────
export const aptitudeAttempts = pgTable("aptitude_attempts", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    category: text("category").notNull(), // "quantitative" | "logical" | "verbal"
    score: integer("score").notNull(),
    totalQuestions: integer("total_questions").notNull(),
    timeTaken: integer("time_taken").notNull(), // seconds
    xpEarned: integer("xp_earned").notNull().default(0),
    attemptedAt: timestamp("attempted_at").defaultNow(),
});

// ─── Typing Results ───────────────────────────────────────────────────────────
export const typingResults = pgTable("typing_results", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    wpm: integer("wpm").notNull(),
    accuracy: real("accuracy").notNull(), // percentage 0-100
    duration: integer("duration").notNull(), // seconds
    mode: text("mode").notNull().default("words"), // "words" | "sentences" | "code"
    xpEarned: integer("xp_earned").notNull().default(0),
    completedAt: timestamp("completed_at").defaultNow(),
});

// ─── Interviews ───────────────────────────────────────────────────────────────
export const interviews = pgTable("interviews", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    interviewType: text("interview_type").notNull(), // "technical" | "hr" | "mixed"
    messages: json("messages").notNull().default([]),
    finalScore: integer("final_score"),
    feedback: text("feedback"),
    xpEarned: integer("xp_earned").notNull().default(0),
    completedAt: timestamp("completed_at").defaultNow(),
});

// ─── Resumes ──────────────────────────────────────────────────────────────────
export const resumes = pgTable("resumes", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }).unique(),
    data: json("data").notNull().default({}),
    aiScore: integer("ai_score"),
    aiFeedback: text("ai_feedback"),
    templateId: text("template_id").notNull().default("modern"),
    updatedAt: timestamp("updated_at").defaultNow(),
});

// ─── Certificates ─────────────────────────────────────────────────────────────
export const certificates = pgTable("certificates", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    moduleName: text("module_name").notNull(),
    issuedAt: timestamp("issued_at").defaultNow(),
});

// ─── Activity Log ─────────────────────────────────────────────────────────────
export const activityLog = pgTable(
    "activity_log",
    {
        id: serial("id").primaryKey(),
        userId: text("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
        date: text("date").notNull(), // YYYY-MM-DD
        activityCount: integer("activity_count").notNull().default(1),
    },
    (table) => ({
        userDateUnique: unique().on(table.userId, table.date),
    })
);

// ─── Type Exports ─────────────────────────────────────────────────────────────
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type CodingSubmission = typeof codingSubmissions.$inferSelect;
export type AptitudeAttempt = typeof aptitudeAttempts.$inferSelect;
export type TypingResult = typeof typingResults.$inferSelect;
export type Interview = typeof interviews.$inferSelect;
export type Resume = typeof resumes.$inferSelect;
export type Certificate = typeof certificates.$inferSelect;
export type ActivityLog = typeof activityLog.$inferSelect;
