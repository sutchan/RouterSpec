// Filename: tests/lib/i18n-config.test.ts
// Version: v0.13.24

import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  FALLBACK_LOCALE,
  HTML_LANG,
  LOCALES,
  isLocale,
  normalizeLocale,
} from '@/lib/i18n/config';
import { translations } from '@/lib/translations';
import { absoluteUrl, SITE_URL } from '@/lib/site';

describe('语言优先级与回退链', () => {
  it('简中 → 繁中 → 英文，默认与回退均为简中', () => {
    expect(LOCALES).toEqual(['zh', 'zh-Hant', 'en']);
    expect(DEFAULT_LOCALE).toBe('zh');
    expect(FALLBACK_LOCALE).toBe('zh');
  });

  it('html lang 取值符合规范', () => {
    expect(HTML_LANG).toEqual({ zh: 'zh', 'zh-Hant': 'zh-Hant', en: 'en' });
  });

  it('localStorage 偏好需通过枚举校验', () => {
    expect(isLocale('zh')).toBe(true);
    expect(isLocale('zh-Hant')).toBe(true);
    expect(isLocale('zh-CN')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });

  it('浏览器语言归一化', () => {
    expect(normalizeLocale('zh-TW')).toBe('zh-Hant');
    expect(normalizeLocale('zh-Hant-HK')).toBe('zh-Hant');
    expect(normalizeLocale('en-US')).toBe('en');
    expect(normalizeLocale('fr-FR')).toBe('zh');
    expect(normalizeLocale(undefined)).toBe('zh');
  });

  it('三语词典均已装配', () => {
    for (const locale of LOCALES) {
      expect(translations[locale]).toBeTruthy();
    }
  });
});

describe('站点域名', () => {
  it('拼接绝对地址且避免双斜杠', () => {
    expect(SITE_URL.endsWith('/')).toBe(false);
    expect(absoluteUrl('/routers')).toBe(`${SITE_URL}/routers`);
    expect(absoluteUrl('compare')).toBe(`${SITE_URL}/compare`);
    expect(absoluteUrl()).toBe(`${SITE_URL}/`);
  });
});
