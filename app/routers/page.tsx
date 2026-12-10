// Filename: app/routers/page.tsx
// Version: v0.13.49

import type { Metadata } from 'next';
import { RoutersContent } from './routers-content';
import { brands, routerSummaries } from '@/lib/summaries';
import { BRAND_PROFILES } from '@/lib/brand-profiles';
import { buildPageMetadata } from '@/lib/seo';
import { RouterCollectionJsonLd } from '@/components/json-ld';

const ROUTER_COUNT = routerSummaries.length;
const BRAND_COUNT = brands.length;
const WIFI7_COUNT = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 7').length;
const WIFI6_COUNT = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 6').length;
const LATEST_YEAR = Math.max(
  ...routerSummaries.map((router) => Number.parseInt(router.release_date, 10) || 0),
);

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string | string[] }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const raw = Array.isArray(params.brand) ? params.brand[0] : params.brand;
  const brand = raw && brands.includes(raw) ? raw : null;
  const profile = brand ? BRAND_PROFILES.find((item) => item.brand === brand) : undefined;
  const count = brand
    ? routerSummaries.filter((router) => router.brand === brand).length
    : ROUTER_COUNT;

  if (brand) {
    return buildPageMetadata({
      title: `${profile?.brandZh ?? brand}路由器大全：${count} 款机型参数与对比`,
      description: `浏览 ${brand} 在 RouterSpec 收录的 ${count} 款路由器，核对 CPU、内存、无线速率、端口与价格区间。可进入品牌页查看品牌背景，并与最多 4 款机型同屏对比。`,
      keywords: [
        `${profile?.brandZh ?? brand}路由器`,
        `${brand} 路由器`,
        `${brand} 路由器参数`,
        '路由器对比',
      ],
      path: `/brands/${profile?.slug ?? ''}`,
      noindex: true,
      imageAlt: `${profile?.brandZh ?? brand}路由器参数与对比`,
    });
  }

  return buildPageMetadata({
    title: `路由器大全：${ROUTER_COUNT} 款 WiFi 7/6 机型参数查询（${LATEST_YEAR}）`,
    description: `按品牌、WiFi 标准与关键词筛选 ${ROUTER_COUNT} 款路由器，覆盖 ${WIFI7_COUNT} 款 WiFi 7、${WIFI6_COUNT} 款 WiFi 6 与 ${BRAND_COUNT} 个品牌。逐台查看 CPU、内存、端口与价格区间，并加入同屏对比。`,
    keywords: [
      '路由器大全',
      '路由器参数查询',
      'WiFi 7 路由器列表',
      'WiFi 6 路由器',
      '2026 路由器',
      '路由器对比',
    ],
    path: '/routers',
    imageAlt: `RouterSpec 收录 ${ROUTER_COUNT} 款路由器的参数列表`,
  });
}

export default async function RoutersPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.brand) ? params.brand[0] : params.brand;
  // URL 参数白名单校验：非法品牌一律回退为「全部」
  const initialBrand = raw && brands.includes(raw) ? raw : null;
  return (
    <>
      <RouterCollectionJsonLd
        name="路由器大全"
        description={`RouterSpec 收录 ${ROUTER_COUNT} 款路由器，覆盖 ${WIFI7_COUNT} 款 WiFi 7、${WIFI6_COUNT} 款 WiFi 6 与 ${BRAND_COUNT} 个品牌。`}
        path="/routers"
        count={ROUTER_COUNT}
        dateModified="2026-12-10"
      />
      <RoutersContent initialBrand={initialBrand} />
    </>
  );
}
