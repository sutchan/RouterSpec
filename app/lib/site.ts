// Filename: app/lib/site.ts
// Version: v0.13.25

import type { Locale } from '@/lib/i18n/config';

// 站点域名单一来源：由 next.config.ts 注入，默认指向真实演示站点
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://router.ewuse.com').replace(
  /\/$/,
  '',
);

export const LOCALE_QUERY_PARAM = 'lang';

export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

// 语言 URL 通过 ?lang= 切换，与客户端 localStorage 偏好保持一致
export function localizedUrl(path: string, locale: Locale): string {
  const url = new URL(absoluteUrl(path));
  url.searchParams.set(LOCALE_QUERY_PARAM, locale);
  return url.toString();
}

export function localizedAlternates(path = '/') {
  return {
    canonical: absoluteUrl(path),
    languages: {
      zh: localizedUrl(path, 'zh'),
      'zh-Hant': localizedUrl(path, 'zh-Hant'),
      en: localizedUrl(path, 'en'),
      'x-default': absoluteUrl(path),
    },
  };
}
