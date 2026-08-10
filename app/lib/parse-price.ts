// Filename: lib/parse-price.ts
// Version: v0.13.21

// Parse the lower price from a router's price range string (e.g. "¥300-500" -> 300).
// Returns 0 when no numeric value is found.
export function parsePrice(priceRange: string): number {
  const match = priceRange.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}
