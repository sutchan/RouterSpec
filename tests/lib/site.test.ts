// Filename: tests/lib/site.test.ts
// Version: v0.13.25

import { describe, expect, it } from 'vitest';
import { absoluteUrl, localizedAlternates, localizedUrl } from '@/lib/site';

describe('site URLs', () => {
  it('生成绝对地址并补齐前导斜杠', () => {
    expect(absoluteUrl()).toBe('https://router.ewuse.com/');
    expect(absoluteUrl('routers')).toBe('https://router.ewuse.com/routers');
  });

  it('生成三语 alternates 与默认链接', () => {
    const alternates = localizedAlternates('/routers/demo');
    expect(alternates.canonical).toBe('https://router.ewuse.com/routers/demo');
    expect(alternates.languages.zh).toBe('https://router.ewuse.com/routers/demo?lang=zh');
    expect(alternates.languages['zh-Hant']).toBe(
      'https://router.ewuse.com/routers/demo?lang=zh-Hant',
    );
    expect(alternates.languages.en).toBe('https://router.ewuse.com/routers/demo?lang=en');
    expect(alternates.languages['x-default']).toBe(alternates.canonical);
    expect(localizedUrl('/', 'en')).toBe('https://router.ewuse.com/?lang=en');
  });
});
