// Filename: tests/lib/summaries.test.ts
// Version: v0.13.25

import { describe, expect, it } from 'vitest';
import { brands, routerSummaries, wifiStandards } from '@/lib/summaries';

describe('路由索引派生', () => {
  it('品牌列表来自数据且无重复', () => {
    expect(brands.length).toBeGreaterThan(0);
    expect(new Set(brands).size).toBe(brands.length);
    expect(brands).toContain(routerSummaries[0].brand);
  });

  it('WiFi 标准来自索引数据，常见新标准置前', () => {
    const observed = new Set(routerSummaries.map((router) => router.wifi_standard));
    expect(wifiStandards.length).toBe(observed.size);
    expect(new Set(wifiStandards)).toEqual(observed);
    const leading = wifiStandards.filter((value) =>
      ['WiFi 7', 'WiFi 6E', 'WiFi 6', 'WiFi 5', '无'].includes(value),
    );
    expect(wifiStandards.slice(0, leading.length)).toEqual(leading);
  });
});
