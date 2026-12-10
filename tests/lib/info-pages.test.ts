// Filename: tests/lib/info-pages.test.ts
// Version: v0.13.45

import { INFO_PAGE_PATHS, INFO_PAGE_SECTIONS, type InfoPageKey } from '@/lib/info-page-config';
import { buildInfoMetadata, INFO_PAGE_SEO } from '@/lib/info-page-seo';

const PAGES: InfoPageKey[] = ['about', 'sources', 'privacy', 'terms'];

describe('信息页配置', () => {
  it('四个信息页路径唯一且章节键不重复', () => {
    expect(new Set(Object.values(INFO_PAGE_PATHS)).size).toBe(PAGES.length);
    for (const page of PAGES) {
      expect(INFO_PAGE_PATHS[page]).toBe(`/${page}`);
      expect(INFO_PAGE_SECTIONS[page].length).toBeGreaterThanOrEqual(4);
      expect(new Set(INFO_PAGE_SECTIONS[page]).size).toBe(INFO_PAGE_SECTIONS[page].length);
    }
  });

  it('metadata 使用独立 canonical 与描述', () => {
    for (const page of PAGES) {
      const metadata = buildInfoMetadata(page);
      expect(metadata.alternates?.canonical).toBe(
        `https://router.appti.cn${INFO_PAGE_PATHS[page]}`,
      );
      expect(metadata.description).toBe(INFO_PAGE_SEO[page].description);
      expect(metadata.openGraph?.url).toBe(`https://router.appti.cn${INFO_PAGE_PATHS[page]}`);
    }
  });
});
