// Filename: lib/parse-price.ts
// Version: v0.13.24

// Parse the lower price from a router's price range string (e.g. "¥300-500" -> 300).
// Returns 0 when no numeric value is found.
export function parsePrice(priceRange: string): number {
  const match = priceRange.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

// Parse the upper price from a router's price range string (e.g. "¥300-500" -> 500).
// Falls back to the lower price when no range separator is present.
export function parsePriceHigh(priceRange: string): number {
  const numbers = priceRange.match(/\d+/g);
  if (!numbers || numbers.length === 0) return 0;
  if (numbers.length === 1) return parseInt(numbers[0], 10);
  return parseInt(numbers[numbers.length - 1], 10);
}
