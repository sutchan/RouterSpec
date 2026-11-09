// Filename: app/lib/parse-price.ts
// Version: v0.13.24

// 解析价格区间下限，找不到数字时返回 0
export function parsePrice(priceRange: string): number {
  const match = priceRange.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

// 解析价格区间上限，无区间时回退为下限
export function parsePriceHigh(priceRange: string): number {
  const numbers = priceRange.match(/\d+/g);
  if (!numbers || numbers.length === 0) return 0;
  if (numbers.length === 1) return parseInt(numbers[0], 10);
  return parseInt(numbers[numbers.length - 1], 10);
}
