// Filename: tests/lib/brand-profiles.test.ts
// Version: v0.13.38

import { BRAND_PROFILES } from '@/lib/brand-profiles';
import { routerSummaries } from '@/lib/summaries';

describe('品牌档案', () => {
  it('品牌、slug 与官网唯一且完整', () => {
    expect(BRAND_PROFILES).toHaveLength(23);
    expect(new Set(BRAND_PROFILES.map((profile) => profile.slug)).size).toBe(23);
    expect(new Set(BRAND_PROFILES.map((profile) => profile.brand)).size).toBe(23);
    for (const profile of BRAND_PROFILES) {
      expect(profile.website.startsWith('https://')).toBe(true);
      expect(profile.intro.zh.length).toBeGreaterThan(20);
      expect(profile.intro['zh-Hant'].length).toBeGreaterThan(20);
      expect(profile.intro.en.length).toBeGreaterThan(30);
    }
  });

  it('机型库中的品牌都有档案', () => {
    const known = new Set(BRAND_PROFILES.map((profile) => profile.brand));
    const dataBrands = new Set(routerSummaries.map((router) => router.brand));
    expect([...dataBrands].every((brand) => known.has(brand))).toBe(true);
  });
});
