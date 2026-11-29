// Filename: tests/lib/translations.test.ts
// Version: v0.13.25

import { describe, expect, it } from 'vitest';
import { LOCALES, translations } from '@/lib/translations';

function leafKeys(value: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(value).flatMap(([key, child]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (child && typeof child === 'object' && !Array.isArray(child)) {
      return leafKeys(child as Record<string, unknown>, path);
    }
    return [path];
  });
}

describe('三语词典', () => {
  it('简中 / 繁中 / 英文键集合一致', () => {
    expect(LOCALES).toEqual(['zh', 'zh-Hant', 'en']);
    const baseline = leafKeys(translations.zh as Record<string, unknown>).sort();
    expect(baseline.length).toBeGreaterThan(100);
    for (const locale of LOCALES) {
      expect(leafKeys(translations[locale] as Record<string, unknown>).sort()).toEqual(baseline);
    }
  });
});
