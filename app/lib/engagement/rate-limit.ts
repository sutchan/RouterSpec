// Filename: app/lib/engagement/rate-limit.ts
// Version: v0.13.56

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
    // 全部桶都活跃时仍需硬性封顶，优先淘汰最久未访问的键，避免内存无上限增长
    if (buckets.size > MAX_BUCKETS) {
      const overflow = Math.max(1, Math.floor(buckets.size * 0.1));
      const oldest = Array.from(buckets.entries())
        .sort((left, right) => left[1].lastSeen - right[1].lastSeen)
        .slice(0, overflow);
      for (const [bucketKey] of oldest) buckets.delete(bucketKey);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimitsForTests(): void {
  buckets.clear();
}
