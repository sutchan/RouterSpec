// Filename: app/lib/seo.ts
// Version: v0.13.49

import type { Metadata } from 'next';
import { absoluteUrl } from '@/lib/site';

export const SITE_NAME = 'RouterSpec';
/** 最近一次数据/内容审计日，供 sitemap 与结构化数据统一引用 */
export const SEO_UPDATED_AT = '2026-12-10';
export const DEFAULT_OG_IMAGE = '/og-image.png';
export const DEFAULT_OG_WIDTH = 1280;
export const DEFAULT_OG_HEIGHT = 640;

export interface PageMetadataInput {
  title: string;
  description: string;
  keywords: string[];
  path: string;
  /** 首页等不希望被模板追加「| RouterSpec」的页面使用 */
  absoluteTitle?: boolean;
  /** 动态筛选/对比组合等薄内容页使用 noindex，但仍允许跟进链接 */
  noindex?: boolean;
  type?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  /** 社交卡片标题；默认在标题后追加站点名 */
  socialTitle?: string;
}

/**
 * 全站 metadata 单一入口：统一 canonical、OG、Twitter 与 robots 口径。
 * 语言切换目前是浏览器端偏好（?lang=），SSR 内容始终为简体中文，
 * 因此不输出指向同一 HTML 的伪 hreflang，避免重复内容与错误本地化信号。
 */
export function buildPageMetadata({
  title,
  description,
  keywords,
  path,
  absoluteTitle = false,
  noindex = false,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  imageAlt = 'RouterSpec 路由器规格大全',
  imageWidth = DEFAULT_OG_WIDTH,
  imageHeight = DEFAULT_OG_HEIGHT,
  socialTitle,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const shareTitle = socialTitle ?? `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    robots: noindex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : { index: true, follow: true },
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: 'zh_CN',
      url,
      siteName: SITE_NAME,
      title: shareTitle,
      description,
      images: [{ url: image, width: imageWidth, height: imageHeight, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description,
      images: [image],
    },
  };
}
