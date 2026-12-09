// Filename: tests/lib/compare-link.test.ts
// Version: v0.13.41

import { describe, expect, it } from 'vitest';
import { buildCompareHref } from '../../app/lib/compare-link';

describe('buildCompareHref', () => {
  it('returns the bare compare page when there is no selection', () => {
    expect(buildCompareHref([])).toBe('/compare');
  });

  it('keeps valid ids in the URL so the page survives storage failures', () => {
    expect(buildCompareHref(['tp-link-archer-be900', 'asus-rt-be88u'])).toBe(
      '/compare?ids=tp-link-archer-be900,asus-rt-be88u',
    );
  });

  it('drops invalid ids and caps the list at four entries', () => {
    expect(buildCompareHref(['ok-1', 'bad id', '<script>', 'ok-2', 'ok-3', 'ok-4'])).toBe(
      '/compare?ids=ok-1,ok-2,ok-3,ok-4',
    );
  });
});
