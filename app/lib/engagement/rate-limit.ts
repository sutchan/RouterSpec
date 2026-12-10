// Filename: app/lib/engagement/rate-limit.ts
// Version: v0.13.48

interface RateLimitEntry {
  timestamps: number[];
  lastSeen: number;
}

const buckets = new Map<string, RateLimitEntry>();
const MAX_BUCKETS = 5000;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

/**
 * 进程内滑动窗口限流。Vercel 多实例/冷启动时不能作为强一致安全边界，
 * 但能显著降低单实例上的脚本刷写和 Blob 写入成本。
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
): RateLimitResult {
  const cutoff = now - windowMs;
  const current = buckets.get(key);
  const timestamps = current ? current.timestamps.filter((value) => value > cutoff) : [];

  if (timestamps.length >= limit) {
    buckets.set(key, { timestamps, lastSeen: now });
    const retryAfterSeconds = Math.max(1, Math.ceil((timestamps[0] + windowMs - now) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  buckets.set(key, { timestamps, lastSeen: now });

  if (buckets.size > MAX_BUCKETS) {
    for (const [bucketKey, entry] of buckets) {
      if (now - entry.lastSeen > windowMs * 2) buckets.delete(bucketKey);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimitsForTests(): void {
  buckets.clear();
}
