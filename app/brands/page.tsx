// Filename: app/brands/page.tsx
// Version: v0.13.37

import type { Metadata } from 'next';
import { routerSummaries } from '@/lib/summaries';
import { BRAND_PROFILES } from '@/lib/brand-profiles';
import { absoluteUrl, localizedAlternates } from '@/lib/site';
import { BrandsContent, type BrandWithCount } from './brands-content';

const ROUTER_COUNT = routerSummaries.length;
const IN_DATA_COUNT = new Set(routerSummaries.map((router) => router.brand)).size;
const BRAND_COUNT = BRAND_PROFILES.length;

const TITLE = `路由器品牌介绍：${BRAND_COUNT} 个品牌定位、历史与代表机型`;
const DESCRIPTION = `RouterSpec 品牌库整理 ${BRAND_COUNT} 个路由器品牌的定位、成立年份、总部与代表系列，已收录 ${IN_DATA_COUNT} 个品牌 ${ROUTER_COUNT} 款机型参数，可直达筛选与对比。`;

function buildProfiles(): BrandWithCount[] {
  const counts = new Map<string, number>();
  for (const router of routerSummaries) {
    counts.set(router.brand, (counts.get(router.brand) ?? 0) + 1);
  }
  return BRAND_PROFILES.map((profile) => ({
    ...profile,
    count: counts.get(profile.brand) ?? 0,
  }));
}

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    '路由器品牌',
    '路由器品牌介绍',
    '路由器厂商',
    'WiFi 7 路由器品牌',
    '华硕路由器',
    'TP-Link 路由器',
    '小米路由器',
    'RouterSpec 品牌库',
  ],
  robots: { index: true, follow: true },
  alternates: localizedAlternates('/brands'),
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: absoluteUrl('/brands'),
    siteName: 'RouterSpec',
    title: `${TITLE} | RouterSpec`,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1280,
        height: 640,
        alt: 'RouterSpec 路由器品牌库',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | RouterSpec`,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function BrandsPage() {
  const profiles = buildProfiles();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl('/brands'),
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: profiles.length,
      itemListElement: profiles.map((profile, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Brand',
          name: profile.brand,
          description: profile.intro.zh,
          url:
            profile.count > 0
              ? absoluteUrl(`/routers?brand=${encodeURIComponent(profile.brand)}`)
              : profile.website,
        },
      })),
    },
  };

  return (
    <>
      <script
        id="brands-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <BrandsContent profiles={profiles} routerCount={ROUTER_COUNT} />
    </>
  );
}
