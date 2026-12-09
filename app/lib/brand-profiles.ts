// Filename: app/lib/brand-profiles.ts
// Version: v0.13.37

import { EXISTING_BRAND_PROFILES } from './brand-profiles-existing';
import { WATCHLIST_BRAND_PROFILES } from './brand-profiles-watchlist';
import type { BrandProfile } from './brand-profile-types';

// 品牌库按「已有在库机型」优先排序，便于目录页分组展示
export const BRAND_PROFILES: BrandProfile[] = [
  ...EXISTING_BRAND_PROFILES,
  ...WATCHLIST_BRAND_PROFILES,
];

export const BRAND_PROFILE_COUNT = BRAND_PROFILES.length;

export function getBrandProfile(slug: string): BrandProfile | undefined {
  return BRAND_PROFILES.find((profile) => profile.slug === slug);
}
