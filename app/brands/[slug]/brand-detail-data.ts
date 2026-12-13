// Filename: app/brands/[slug]/brand-detail-data.ts
// Version: v0.13.56

import type { Metadata } from 'next';
import type { BrandProfile } from '@/lib/brand-profile-types';
import type { RouterSummary } from '@/lib/types/router-summary';
import { routerSummaries } from '@/lib/summaries';
import { absoluteUrl } from '@/lib/site';
import { buildPageMetadata, SEO_UPDATED_AT } from '@/lib/seo';
import { getRouterDisplayName } from '@/lib/router-name';

export interface BrandFaqItem {
  q: string;
  a: string;
}

export function getBrandModels(brand: string): RouterSummary[] {
  return routerSummaries
    .filter((router) => router.brand === brand)
    .sort((a, b) => b.release_date.localeCompare(a.release_date));
}

export function buildBrandFaq(profile: BrandProfile, models: RouterSummary[]): BrandFaqItem[] {
  const wifi7 = models.filter((router) => router.wifi_standard === 'WiFi 7').length;
  const wifi6 = models.filter((router) => router.wifi_standard === 'WiFi 6').length;
  const latest = models[0];

  return [
    {
      q: `${profile.brandZh}有哪些路由器在库？`,
      a: latest
        ? `RouterSpec 当前收录 ${profile.brandZh} ${models.length} 款路由器，其中 WiFi 7 ${wifi7} 款、WiFi 6 ${wifi6} 款，最新机型为 ${latest.model}（${latest.release_date}）。`
        : `RouterSpec 目前尚未收录 ${profile.brandZh} 的在库机型，品牌档案仅用于介绍品牌定位与官方渠道。`,
    },
    {
      q: `${profile.brandZh}路由器的品牌定位是什么？`,
      a: profile.intro.zh,
    },
    {
      q: `${profile.brandZh}路由器的参数如何核对？`,
      a: `参数优先取自 ${profile.brand} 官网与官方规格页，价格区间为发布时参考值；购买前请以官网最新信息为准。`,
    },
  ];
}

export function buildBrandMetadata(profile: BrandProfile, models: RouterSummary[]): Metadata {
  const wifi7 = models.filter((router) => router.wifi_standard === 'WiFi 7').length;
  const latest = models[0];
  const title = latest
    ? `${profile.brandZh}（${profile.brand}）路由器大全：${models.length} 款机型参数与对比`
    : `${profile.brandZh}（${profile.brand}）路由器品牌介绍：定位、历史与官网`;
  const description = latest
    ? `${profile.brandZh}路由器在 RouterSpec 收录 ${models.length} 款，其中 ${wifi7} 款 WiFi 7；最新为 ${latest.model}。查看品牌定位、成立年份、代表机型与完整硬件参数，并进入同屏对比。`
    : `${profile.brandZh}（${profile.brand}）品牌档案：${profile.intro.zh}${profile.founded ? ` 成立于 ${profile.founded} 年。` : ''}当前暂无在库机型。`;

  return buildPageMetadata({
    title,
    description,
    keywords: [
      profile.brand,
      profile.brandZh,
      `${profile.brandZh}路由器`,
      `${profile.brand} 路由器`,
      `${profile.brand} 路由器参数`,
      latest?.model ?? '路由器品牌',
      '路由器对比',
    ],
    path: `/brands/${profile.slug}`,
    imageAlt: `${profile.brandZh}路由器品牌与机型`,
  });
}

export function buildBrandSchema(profile: BrandProfile, models: RouterSummary[]) {
  const url = absoluteUrl(`/brands/${profile.slug}`);
  const faq = buildBrandFaq(profile, models);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: `${profile.brandZh}（${profile.brand}）路由器`,
        description: profile.intro.zh,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${absoluteUrl('/')}#website` },
        about: {
          '@type': 'Brand',
          '@id': `${url}#brand`,
          name: profile.brand,
          alternateName: profile.brandZh,
          description: profile.intro.zh,
          ...(profile.founded ? { foundingDate: String(profile.founded) } : {}),
          url: profile.website,
        },
        mainEntity:
          models.length > 0
            ? {
                '@type': 'ItemList',
                numberOfItems: models.length,
                itemListElement: models.slice(0, 30).map((router, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: getRouterDisplayName(router, 'zh'),
                  url: absoluteUrl(`/routers/${router.id}`),
                })),
              }
            : undefined,
        dateModified: SEO_UPDATED_AT,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: '品牌库', item: absoluteUrl('/brands') },
          { '@type': 'ListItem', position: 3, name: profile.brandZh, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}
