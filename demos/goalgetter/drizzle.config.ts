import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config(); // 👈 مهم عشان يقرأ DATABASE_URL من .env

if (!process.env.DATABASE_URL) {
  throw new Error("❌ DATABASE_URL is not set in .env file");
}

export default defineConfig({
  out: "./drizzle", // أفضل نسميه drizzle بدل migrations
  schema: "./shared/schema.ts", // مسار سكيمة المشروع
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
