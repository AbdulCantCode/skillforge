// @ts-ignore - drizzle-kit types may not be present but the package works at runtime
import type { Config } from "drizzle-kit";

import { config } from "dotenv";
config({ path: ".env.local" });

export default {
    schema: "./src/db/schema.ts",
    out: "./src/db/migrations",
    dialect: "postgresql",
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
} satisfies Config;
