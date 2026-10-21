// 🔐 Better Auth instance shared by the API (cookies for web, bearer for mobile).
import { betterAuth } from "better-auth";
import { bearer } from "better-auth/plugins";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

import { db, mongoClient } from "../../src/lib/db";
import { config } from "./config";

/**
 * Better Auth for the Express API.
 * - Cookies serve the website.
 * - The bearer plugin serves the Android app (`Authorization: Bearer <token>`).
 * Both read the same MongoDB collections as the Next.js site, so one account works everywhere.
 */
export const auth = betterAuth({
  appName: "نیر‌ی کلاب",
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: {
    allowedHosts: config.allowedHosts,
    protocol: "auto",
    fallback: config.siteUrl,
  },
  trustedOrigins: config.corsOrigins,
  database: mongodbAdapter(db, { client: mongoClient }),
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
  plugins: [bearer()],
});
