// Filename: app/sitemap.ts
// Version: v0.13.49

import type { MetadataRoute } from 'next';
import { routers } from '@/lib/data';
import { routerSummaries } from '@/lib/summaries';
import { BRAND_PROFILES } from '@/lib/brand-profiles';
import { absoluteUrl } from '@/lib/site';
import { SEO_UPDATED_AT } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  // 使用最近一次数据审计日，避免每次构建都声称「刚刚更新」
  const lastModified = SEO_UPDATED_AT;
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: absoluteUrl('/routers'),
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/brands'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/compare'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/usage'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl('/disclaimer'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/about'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: absoluteUrl('/sources'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: absoluteUrl('/privacy'),
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: absoluteUrl('/terms'),
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];

  const brandPages: MetadataRoute.Sitemap = BRAND_PROFILES.map((profile) => ({
    url: absoluteUrl(`/brands/${profile.slug}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  const routerPages: MetadataRoute.Sitemap = routers.map((router) => ({
    url: absoluteUrl(`/routers/${router.id}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...brandPages, ...routerPages];
}
