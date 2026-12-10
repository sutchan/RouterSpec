// Filename: app/robots.ts
// Version: v0.13.49

import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';

// 生成式引擎抓取方：显式允许，便于 AI 检索准确引用公开参数
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'meta-externalagent',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // 仅屏蔽互动 API；若屏蔽 /_next，搜索引擎将无法取到渲染所需 JS/CSS
        disallow: ['/api/'],
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/api/'],
      })),
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: new URL(absoluteUrl('/')).origin,
  };
}
