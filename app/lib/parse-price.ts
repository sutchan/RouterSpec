// Filename: app/lib/parse-price.ts
// Version: v0.13.25

// 价格串统一提取：优先识别带货币符号的价格，其次识别显式区间，最后回退为末尾数字，
// 避免型号中的数字（如 AX6000）被误判为价格。
function extractPrices(priceRange: string): number[] {
  if (!priceRange) return [];

  const currencyMatches = Array.from(
    priceRange.matchAll(/(?:¥|￥|RMB|人民币)\s*(\d+(?:\.\d+)?)/g),
  );
  if (currencyMatches.length > 0) {
    const values = currencyMatches
      .map((match) => Number(match[1]))
      .filter(Number.isFinite);
    // ¥300-500 这类省略后续货币符号的写法：补全区间内后续的金额
    const lastMatch = currencyMatches[currencyMatches.length - 1];
    const tail = priceRange.slice((lastMatch.index ?? 0) + lastMatch[0].length);
    const rangeTail = tail.match(
      /^\s*(?:(?:[-–—~～]|至)\s*(?:¥|￥|RMB|人民币)?\s*\d+(?:\.\d+)?\s*)+/,
    )?.[0];
    if (rangeTail) {
      values.push(
        ...Array.from(rangeTail.matchAll(/\d+(?:\.\d+)?/g), (match) => Number(match[0])),
      );
    }
    return values;
  }

  const range = priceRange.match(
    /(\d+(?:\.\d+)?)\s*(?:[-–—~～]|至)\s*(?:¥|￥|RMB|人民币)?\s*(\d+(?:\.\d+)?)/,
  );
  if (range) return [Number(range[1]), Number(range[2])].filter(Number.isFinite);

  const numbers = priceRange.match(/\d+(?:\.\d+)?/g)?.map(Number) ?? [];
  const last = numbers[numbers.length - 1];
  return Number.isFinite(last) ? [last] : [];
}

// 解析价格区间下限，找不到数字时返回 0
export function parsePrice(priceRange: string): number {
  return extractPrices(priceRange)[0] ?? 0;
}

// 解析价格区间上限，无区间时回退为下限
export function parsePriceHigh(priceRange: string): number {
  const values = extractPrices(priceRange);
  if (values.length === 0) return 0;
  return values[values.length - 1];
}
