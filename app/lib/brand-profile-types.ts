// Filename: app/lib/brand-profile-types.ts
// Version: v0.13.38

import type { Locale } from './i18n/config';

export type BrandOrigin = 'cn' | 'tw' | 'hk' | 'us' | 'lv';

export interface BrandProfile {
  slug: string;
  brand: string;
  brandZh: string;
  origin: BrandOrigin;
  founded: number;
  website: string;
  intro: Record<Locale, string>;
}
