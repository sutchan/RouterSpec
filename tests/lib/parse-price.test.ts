// Filename: tests/lib/parse-price.test.ts
// Version: v0.13.25

import { describe, expect, it } from 'vitest';
import { parsePrice, parsePriceHigh } from '@/lib/parse-price';

describe('parsePrice', () => {
  it('解析价格区间下限', () => {
    expect(parsePrice('¥300-500')).toBe(300);
    expect(parsePrice('1299 元')).toBe(1299);
  });

  it('无数字时返回 0', () => {
    expect(parsePrice('暂无报价')).toBe(0);
    expect(parsePrice('')).toBe(0);
  });

  it('不被型号中的数字误导', () => {
    expect(parsePrice('AX6000 价格 ¥4500-¥5500')).toBe(4500);
    expect(parsePrice('型号 AX6000 售价 500')).toBe(500);
    expect(parsePrice('BE22000')).toBe(22000);
  });
});

describe('parsePriceHigh', () => {
  it('解析价格区间上限', () => {
    expect(parsePriceHigh('¥300-500')).toBe(500);
    expect(parsePriceHigh('¥1000-2000-3000')).toBe(3000);
  });

  it('单值与无数字时回退', () => {
    expect(parsePriceHigh('¥799')).toBe(799);
    expect(parsePriceHigh('暂无报价')).toBe(0);
  });
});
