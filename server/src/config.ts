// ⚙️ API configuration. Values come from `.env.local`, never from source.

/** Splits a comma-separated env value, falling back when it is missing. */
const list = (value: string | undefined, fallback: string[]) =>
  value
    ? value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : fallback;

export const config = {
  port: Number(process.env.API_PORT ?? 4000),
  /** Public origin of the website. Better Auth builds cookies and redirects from it. */
  siteUrl: process.env.BETTER_AUTH_URL ?? "http://localhost:3000",
  /** Hosts Better Auth accepts for the request origin (for example `localhost:*`). */
  allowedHosts: list(process.env.BETTER_AUTH_ALLOWED_HOSTS, ["localhost:*"]),
  /** Browser origins allowed to call the API (website dev server, Android WebView). */
  corsOrigins: list(process.env.API_CORS_ORIGINS, [
    "http://localhost:3000",
    "http://localhost:5173", // 🧪 mobile app dev server
    "https://localhost",
    "capacitor://localhost",
  ]),
  /**
   * 🌐 Number of reverse proxies in front of the API (0 = none).
   * Only set this behind a proxy you control, so client IPs cannot be spoofed.
   */
  trustProxy: Number(process.env.API_TRUST_PROXY ?? 0),
};
