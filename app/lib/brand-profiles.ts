// Filename: app/lib/brand-profiles.ts
// Version: v0.13.49

import { EXISTING_BRAND_PROFILES } from './brand-profiles-existing';
import { NEW_BRAND_PROFILES_2026 } from './brand-profiles-2026';
import { CN_CONSUMER_BRAND_PROFILES } from './brand-profiles-cn-consumer';
import { CN_ENTERPRISE_BRAND_PROFILES } from './brand-profiles-cn-enterprise';
import { ASIA_BRAND_PROFILES } from './brand-profiles-asia';
import { GLOBAL_BRAND_PROFILES } from './brand-profiles-global';
import { WATCHLIST_BRAND_PROFILES } from './brand-profiles-watchlist';
import type { BrandProfile } from './brand-profile-types';

// 品牌库按「已有在库机型」优先排序，便于目录页分组展示
export const BRAND_PROFILES: BrandProfile[] = [
  ...EXISTING_BRAND_PROFILES,
  ...NEW_BRAND_PROFILES_2026,
  ...CN_CONSUMER_BRAND_PROFILES,
  ...CN_ENTERPRISE_BRAND_PROFILES,
  ...ASIA_BRAND_PROFILES,
  ...GLOBAL_BRAND_PROFILES,
  ...WATCHLIST_BRAND_PROFILES,
];

export const BRAND_PROFILE_COUNT = BRAND_PROFILES.length;

export function getBrandProfile(slug: string): BrandProfile | undefined {
  return BRAND_PROFILES.find((profile) => profile.slug === slug);
}
