export interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface BucketEntry {
  count: number;
  resetAt: number;
}

/**
 * Lightweight in-memory fixed-window rate limiter for public form endpoints.
 * Bounds memory by pruning expired entries whenever the bucket map grows large.
 */
export function createRateLimiter(options: RateLimitOptions) {
  const { windowMs, maxRequests } = options;
  const buckets = new Map<string, BucketEntry>();

  const prune = (now: number) => {
    for (const [key, entry] of buckets.entries()) {
      if (now >= entry.resetAt) {
        buckets.delete(key);
      }
    }
  };

  const check = (key: string, now: number = Date.now()): RateLimitResult => {
    if (buckets.size > 500) {
      prune(now);
    }

    const safeKey = key.trim() || 'unknown';
    const existing = buckets.get(safeKey);

    if (!existing || now >= existing.resetAt) {
      buckets.set(safeKey, { count: 1, resetAt: now + windowMs });
      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - 1),
        retryAfterSeconds: Math.ceil(windowMs / 1000),
      };
    }

    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - existing.count),
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  };

  return { check, prune, size: () => buckets.size };
}

/**
 * Returns true if a hidden honeypot field was populated by an automated bot.
 */
export function isHoneypotTriggered(value: unknown): boolean {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return Boolean(value);
}

/**
 * Normalizes a client IP key from Express request info so IPv4-mapped IPv6
 * addresses share the same bucket.
 */
export function normalizeClientKey(ip: string | undefined, routeScope: string): string {
  const cleaned = (ip || 'unknown').trim().replace(/^::ffff:/i, '').toLowerCase();
  return `${routeScope}:${cleaned}`;
}
