// Filename: app/lib/info-page-seo.ts
// Version: v0.13.45

import type { Metadata } from 'next';
import { absoluteUrl, localizedAlternates } from '@/lib/site';
import { INFO_PAGE_PATHS, type InfoPageKey } from '@/lib/info-page-config';

interface InfoPageSeo {
  title: string;
  description: string;
  keywords: string[];
}

export const INFO_PAGE_SEO: Record<InfoPageKey, InfoPageSeo> = {
  about: {
    title: '关于 RouterSpec：开源路由器硬件参数数据库',
    description:
      '了解 RouterSpec 的项目定位、数据维护方式、开源许可与独立性。收录主流路由器硬件参数，支持查询、筛选与最多 4 款同屏对比。',
    keywords: ['关于 RouterSpec', '路由器参数数据库', '开源路由器项目', '路由器规格查询'],
  },
  sources: {
    title: '数据来源与核对方法：路由器参数如何验证',
    description:
      'RouterSpec 的数据来源、机型图匹配、参数核对流程与纠错机制：优先品牌官网与官方资料，无法核实的记录不编造。',
    keywords: ['路由器参数来源', '路由器数据核实', '路由器官网规格', 'RouterSpec 数据方法'],
  },
  privacy: {
    title: '隐私政策：本地存储与无追踪说明',
    description:
      'RouterSpec 无需账号，主题、语言、设置与对比记录只保存在浏览器 LocalStorage；站点不设置广告或分析 Cookie。',
    keywords: ['RouterSpec 隐私政策', '路由器网站隐私', 'LocalStorage', '无追踪'],
  },
  terms: {
    title: '使用条款：MIT 许可、引用与合理使用',
    description:
      'RouterSpec 使用条款：代码采用 MIT License，参数数据引用需注明来源，禁止滥用抓取、冒充官方或误导性使用。',
    keywords: ['RouterSpec 使用条款', 'MIT License', '数据引用', '合理使用'],
  },
};

export function buildInfoMetadata(pageKey: InfoPageKey): Metadata {
  const seo = INFO_PAGE_SEO[pageKey];
  const path = INFO_PAGE_PATHS[pageKey];

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    robots: { index: true, follow: true },
    alternates: localizedAlternates(path),
    openGraph: {
      type: 'article',
      locale: 'zh_CN',
      url: absoluteUrl(path),
      siteName: 'RouterSpec',
      title: `${seo.title} | RouterSpec`,
      description: seo.description,
      images: [{ url: '/og-image.png', width: 1280, height: 640, alt: 'RouterSpec' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.title} | RouterSpec`,
      description: seo.description,
      images: ['/og-image.png'],
    },
  };
}
