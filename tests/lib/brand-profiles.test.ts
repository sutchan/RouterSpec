// Filename: tests/lib/brand-profiles.test.ts
// Version: v0.13.49

import { BRAND_PROFILES } from '@/lib/brand-profiles';
import { routerSummaries } from '@/lib/summaries';

describe('品牌档案', () => {
  it('品牌、slug 与官网唯一且完整', () => {
    expect(BRAND_PROFILES).toHaveLength(54);
    expect(new Set(BRAND_PROFILES.map((profile) => profile.slug)).size).toBe(54);
    expect(new Set(BRAND_PROFILES.map((profile) => profile.brand)).size).toBe(54);
    for (const profile of BRAND_PROFILES) {
      expect(/^https?:\/\//.test(profile.website)).toBe(true);
      expect(profile.intro.zh.length).toBeGreaterThan(20);
      expect(profile.intro['zh-Hant'].length).toBeGreaterThan(20);
      expect(profile.intro.en.length).toBeGreaterThan(30);
    }
  });

  it('新增国产与海外品牌均已建档', () => {
    const slugs = new Set(BRAND_PROFILES.map((profile) => profile.slug));
    for (const slug of [
      'fast',
      'netcore',
      '360',
      'jd-cloud',
      'glinet',
      'maipu',
      'dcn',
      'feiyuxing',
      'aite',
      'wayos',
      'sangfor',
      'fiberhome',
      'ty',
      'jiulian',
      'skyworth',
      'youhua',
      'edimax',
      'draytek',
      'engenius',
      'totolink',
      'iptime',
      'buffalo',
      'elecom',
      'avm',
      'firewalla',
      'plume',
      'cisco',
      'aruba',
      'juniper',
      'fortinet',
      'ruckus',
    ]) {
      expect(slugs.has(slug)).toBe(true);
    }
  });

  it('机型库中的品牌都有档案', () => {
    const known = new Set(BRAND_PROFILES.map((profile) => profile.brand));
    const dataBrands = new Set(routerSummaries.map((router) => router.brand));
    expect([...dataBrands].every((brand) => known.has(brand))).toBe(true);
  });

  it('每个品牌档案都有至少一款在库机型', () => {
    const dataBrands = new Set(routerSummaries.map((router) => router.brand));
    for (const profile of BRAND_PROFILES) {
      expect(dataBrands.has(profile.brand)).toBe(true);
    }
  });
});
