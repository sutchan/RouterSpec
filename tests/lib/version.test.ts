// Filename: tests/lib/version.test.ts
// Version: v0.13.24

import { describe, expect, it } from 'vitest';
import { BUILD_ID, VERSION_LABEL, formatBuildId } from '@/lib/version';

describe('formatBuildId', () => {
  it('固定为 10 位 yymmddhhmm', () => {
    expect(formatBuildId(new Date(2026, 10, 5, 12, 59))).toBe('2611051259');
    expect(formatBuildId(new Date(2026, 0, 1, 0, 0))).toBe('2601010000');
  });
});

describe('VERSION_LABEL', () => {
  it('页脚格式恒定为 V{semver}· build {10 位编号}', () => {
    expect(VERSION_LABEL).toMatch(/^V\d+\.\d+\.\d+· build \d{10}$/);
    expect(BUILD_ID).toMatch(/^\d{10}$/);
  });
});
