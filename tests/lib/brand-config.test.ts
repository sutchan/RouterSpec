// Filename: tests/lib/brand-config.test.ts
// Version: v0.13.25

import { describe, expect, it } from 'vitest';
import { getBrandImage, getBrandStyle } from '@/lib/brand-config';

describe('品牌视觉配置', () => {
  it('已知品牌返回专属样式与图片', () => {
    const asus = getBrandStyle('ASUS');
    expect(asus.image).toBe('/images/routers/asus.svg');
    expect(asus.gradient).toContain('from-blue-50');
    expect(getBrandImage('Xiaomi')).toBe('/images/routers/xiaomi.svg');
  });

  it('未知品牌回退到占位样式', () => {
    const fallback = getBrandStyle('unknown-brand');
    expect(fallback.image).toBe('/images/placeholder-router.svg');
    expect(fallback.gradient).toContain('from-zinc-100');
  });
});
