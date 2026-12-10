// Filename: app/sitemap.ts
// Version: v0.13.45

import type { MetadataRoute } from 'next';
import { routers, DATA_UPDATED_AT } from '@/lib/data';
import { absoluteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  // 使用数据中最新机型年份作为更新时间，避免每次构建都声称「刚刚更新」
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: absoluteUrl('/routers'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/brands'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/compare'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/usage'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl('/disclaimer'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: absoluteUrl('/about'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: absoluteUrl('/sources'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: absoluteUrl('/privacy'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: absoluteUrl('/terms'),
      lastModified: DATA_UPDATED_AT,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ];

  const routerPages: MetadataRoute.Sitemap = routers.map((router) => ({
    url: absoluteUrl(`/routers/${router.id}`),
    lastModified: DATA_UPDATED_AT,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticPages, ...routerPages];
}
