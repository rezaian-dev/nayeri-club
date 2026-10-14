/**
 * 🛡️ Fixed-window rate limiter for Route Handlers.
 *
 * Limits are kept per server instance. Multi-instance deployments should
 * use a shared store (for example Redis) behind the same interface.
 */

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 5_000;

export type RateResult = { ok: true } | { ok: false; retryAfterSeconds: number };

/** Counts a hit for `key` and reports whether it is still within `limit`. */
export function rateLimit(key: string, limit: number, windowMs: number): RateResult {
  const now = Date.now();

  // 🧹 Drop expired buckets when the map grows, so memory stays bounded.
  if (buckets.size > MAX_BUCKETS) {
    for (const [name, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(name);
    }
  }

  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }

  current.count += 1;
  if (current.count > limit) {
    return { ok: false, retryAfterSeconds: Math.ceil((current.resetAt - now) / 1000) };
  }
  return { ok: true };
}

/** Best-effort client IP. Trust `x-forwarded-for` only behind your own proxy. */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}
