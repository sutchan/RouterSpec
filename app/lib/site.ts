// Filename: app/lib/site.ts
// Version: v0.13.24

// 站点域名单一来源：由 next.config.ts 注入，默认指向真实演示站点
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://router.ewuse.com').replace(
  /\/$/,
  '',
);

export function absoluteUrl(path = '/'): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
