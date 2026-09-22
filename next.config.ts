// ⚙️ Next.js configuration: security headers, dev origins and build options.
import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * 🔐 Content Security Policy.
 * `'unsafe-inline'` is kept for scripts and styles because Next.js hydration,
 * the theme bootstrap and Ant Design use inline code. A nonce-based policy is
 * the next hardening step.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  typedRoutes: true,
  // 🚫 Do not advertise the framework.
  poweredByHeader: false,
  // Dev-only: lets the sandbox preview origin load HMR and dev resources.
  allowedDevOrigins: ["*.e2b.app", "localhost:3000"],
  // Low-memory hosts can set NEXT_SKIP_TYPECHECK=1 and run `tsc --noEmit` separately.
  typescript: { ignoreBuildErrors: process.env.NEXT_SKIP_TYPECHECK === "1" },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
