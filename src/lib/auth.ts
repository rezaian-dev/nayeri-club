// 🔐 Better Auth server instance for the Next.js app (MongoDB adapter).
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { nextCookies } from "better-auth/next-js";

import { db, mongoClient } from "@/lib/db";

// 🌐 Allowed hosts: local dev, the env override, and Vercel's own system variables.
// Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every deployment, so the production domain is always trusted.
const allowedHosts = [
  ...(process.env.BETTER_AUTH_ALLOWED_HOSTS ?? "localhost:*").split(","),
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  process.env.VERCEL_URL,
]
  .map((host) => host?.trim() ?? "")
  .filter(Boolean)
  .filter((host, index, all) => all.indexOf(host) === index);

export const auth = betterAuth({
  appName: "نیر‌ی کلاب",
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: {
    allowedHosts,
    protocol: "auto",
    fallback: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  },
  database: mongodbAdapter(db, { client: mongoClient }),
  // Prefixed collections keep Better Auth data apart from other apps on the same database.
  user: {
    modelName: "nayeri_user",
    additionalFields: {
      phone: { type: "string", required: false },
      city: { type: "string", required: false },
      role: { type: "string", required: false, defaultValue: "customer", input: false },
    },
  },
  session: { modelName: "nayeri_session" },
  account: { modelName: "nayeri_account" },
  verification: { modelName: "nayeri_verification" },
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
  },
  // Keep last: lets server actions and route handlers set cookies.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
