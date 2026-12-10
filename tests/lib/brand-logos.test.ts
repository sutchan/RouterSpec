// Filename: tests/lib/brand-logos.test.ts
// Version: v0.13.42

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { BRAND_LOGO_MAP, brandToSlug, getBrandLogoByBrand } from '@/lib/brand-logos';
import { BRAND_PROFILES } from '@/lib/brand-profiles';

describe('品牌 Logo 资源', () => {
  it('全部品牌都有唯一本地 Logo 文件', () => {
    const slugs = new Set(BRAND_PROFILES.map((profile) => profile.slug));
    for (const slug of Object.keys(BRAND_LOGO_MAP)) {
      expect(slugs.has(slug)).toBe(true);
    }
    for (const profile of BRAND_PROFILES) {
      expect(BRAND_LOGO_MAP[profile.slug]).toBe(`/images/brands/${profile.slug}.webp`);
    }
    expect(Object.keys(BRAND_LOGO_MAP)).toHaveLength(BRAND_PROFILES.length);
    expect(new Set(Object.values(BRAND_LOGO_MAP)).size).toBe(Object.keys(BRAND_LOGO_MAP).length);
  });

  it('Logo 文件存在且位于 public/images/brands', () => {
    for (const logo of Object.values(BRAND_LOGO_MAP)) {
      expect(logo.startsWith('/images/brands/')).toBe(true);
      expect(existsSync(join(process.cwd(), 'public', logo))).toBe(true);
    }
  });

  it('品牌显示名可归一为 Logo slug', () => {
    expect(brandToSlug('TP-Link')).toBe('tp-link');
    expect(brandToSlug('D-Link')).toBe('d-link');
    expect(brandToSlug('Google Nest')).toBe('google-nest');
    expect(getBrandLogoByBrand('Amazon eero')).toBe('/images/brands/amazon-eero.webp');
  });
});
