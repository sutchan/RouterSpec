// Filename: tests/lib/engagement-state-fixtures.ts
// Version: v0.13.56

import type { Review } from '@/lib/types/router';

export const ROUTER_ID = 'test-router';
export const NOW = '2026-12-10T02:00:00.000Z';
export const HASH_A = 'a'.repeat(32);
export const HASH_B = 'b'.repeat(32);

export function review(id: string, rating = 5, createdAt = NOW): Review {
  return {
    id,
    routerId: ROUTER_ID,
    rating,
    comment: `comment-${id}`,
    userName: `user-${id}`,
    date: createdAt.slice(0, 10),
    createdAt,
  };
}
