// Filename: app/lib/brand-profile-types.ts
// Version: v0.13.49

import type { Locale } from './i18n/config';

// 品牌总部所在地：新增德国、日本、韩国，覆盖欧洲与日韩网络品牌
export type BrandOrigin = 'cn' | 'tw' | 'hk' | 'us' | 'lv' | 'de' | 'jp' | 'kr';

export interface BrandProfile {
  slug: string;
  brand: string;
  brandZh: string;
  origin: BrandOrigin;
  /** 品牌/母公司创立年份；公开资料无法确认时留空，不用估算值冒充事实 */
  founded: number | null;
  website: string;
  intro: Record<Locale, string>;
}
