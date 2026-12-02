// Filename: tests/lib/site.test.ts
// Version: v0.13.29

import { absoluteUrl, localizedAlternates, localizedUrl, SITE_URL } from '@/lib/site';

describe('site URLs', () => {
  it('默认站点域名指向真实生产站', () => {
    expect(SITE_URL).toBe('https://router.appti.cn');
    expect(absoluteUrl()).toBe('https://router.appti.cn/');
    expect(absoluteUrl('routers')).toBe('https://router.appti.cn/routers');
  });

  it('生成三语 alternates 与默认链接', () => {
    const alternates = localizedAlternates('/routers/demo');
    expect(alternates.canonical).toBe('https://router.appti.cn/routers/demo');
    expect(alternates.languages.zh).toBe('https://router.appti.cn/routers/demo?lang=zh');
    expect(alternates.languages['zh-Hant']).toBe(
      'https://router.appti.cn/routers/demo?lang=zh-Hant',
    );
    expect(alternates.languages.en).toBe('https://router.appti.cn/routers/demo?lang=en');
    expect(alternates.languages['x-default']).toBe(alternates.canonical);
    expect(localizedUrl('/', 'en')).toBe('https://router.appti.cn/?lang=en');
  });
});
