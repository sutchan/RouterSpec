// Filename: app/lib/brand-profiles-existing.ts
// Version: v0.13.37

import { EXISTING_BRAND_PROFILES_A } from './brand-profiles-existing-a';
import { EXISTING_BRAND_PROFILES_B } from './brand-profiles-existing-b';
import type { BrandProfile } from './brand-profile-types';

// 在库品牌按机型数量与知名度排序，分两组维护以控制单文件行数
export const EXISTING_BRAND_PROFILES: BrandProfile[] = [
  ...EXISTING_BRAND_PROFILES_A,
  ...EXISTING_BRAND_PROFILES_B,
];
