// Filename: tests/lib/engagement-rate-limit.test.ts
// Version: v0.13.48

import { checkRateLimit, resetRateLimitsForTests } from '@/lib/engagement/rate-limit';

describe('checkRateLimit', () => {
  beforeEach(() => resetRateLimitsForTests());

  it('窗口内允许到上限，超出后返回剩余等待秒数', () => {
    const start = 1_000;

    expect(checkRateLimit('ip:router', 2, 1_000, start)).toEqual({
      allowed: true,
      retryAfterSeconds: 0,
    });
    expect(checkRateLimit('ip:router', 2, 1_000, start + 100).allowed).toBe(true);
    expect(checkRateLimit('ip:router', 2, 1_000, start + 500)).toEqual({
      allowed: false,
      retryAfterSeconds: 1,
    });
  });

  it('窗口滑动后恢复，并支持不同键隔离', () => {
    const start = 1_000;
    expect(checkRateLimit('a', 1, 1_000, start).allowed).toBe(true);
    expect(checkRateLimit('a', 1, 1_000, start + 500).allowed).toBe(false);
    expect(checkRateLimit('b', 1, 1_000, start + 500).allowed).toBe(true);
    expect(checkRateLimit('a', 1, 1_000, start + 1_100).allowed).toBe(true);
  });

  it('reset 清空所有窗口', () => {
    expect(checkRateLimit('a', 1, 1_000, 1).allowed).toBe(true);
    expect(checkRateLimit('a', 1, 1_000, 2).allowed).toBe(false);
    resetRateLimitsForTests();
    expect(checkRateLimit('a', 1, 1_000, 3).allowed).toBe(true);
  });
});
