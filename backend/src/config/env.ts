import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(8080),
  CLIENT_URL: z.string().default("http://localhost:3000"),
  ALLOWED_ORIGINS: z.string().optional(),
  MONGODB_URI: z.string().min(1),
  REDIS_URL: z.string().min(1),
  ADMIN_API_KEY: z.string().optional(),
  INGEST_API_KEY: z.string().optional(),
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
  GROQ_API_KEY: z.string().optional(),
  GROQ_MODEL: z.string().default("llama-3.3-70b-versatile"),
  GROQ_FAST_MODEL: z.string().default("llama-3.1-8b-instant"),
  HF_API_KEY: z.string().optional(),
  HF_TEXT_MODEL: z.string().default("google/gemma-2-2b-it"),
  HF_NLP_MODEL: z.string().default("google/gemma-2-2b-it"),
  FIREBASE_PROJECT_ID: z.string().optional(),
  FIREBASE_CLIENT_EMAIL: z.string().optional(),
  FIREBASE_PRIVATE_KEY: z.string().optional()
});

export const env = envSchema.parse(process.env);

export const allowedOrigins = (env.ALLOWED_ORIGINS ?? env.CLIENT_URL)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
