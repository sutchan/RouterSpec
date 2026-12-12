// Filename: app/routers/page.tsx
// Version: v0.13.49

import type { Metadata } from 'next';
import { RoutersContent } from './routers-content';
import { brands, routerSummaries, wifiStandards } from '@/lib/summaries';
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
  searchParams: Promise<{
    brand?: string | string[];
    wifi?: string | string[];
    q?: string | string[];
  }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const raw = Array.isArray(params.brand) ? params.brand[0] : params.brand;
  const brand = raw && brands.includes(raw) ? raw : null;
  const rawWifi = Array.isArray(params.wifi) ? params.wifi[0] : params.wifi;
  const wifi = rawWifi && wifiStandards.includes(rawWifi) ? rawWifi : null;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = rawQuery?.trim().slice(0, 80) || null;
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

  if (wifi) {
    const count = routerSummaries.filter((router) => router.wifi_standard === wifi).length;
    return buildPageMetadata({
      title: `${wifi} 路由器大全：${count} 款机型参数与对比（${LATEST_YEAR}）`,
      description: `浏览 RouterSpec 收录的 ${count} 款 ${wifi} 路由器，核对 CPU、内存、无线速率、2.5G/10G 端口与价格区间，并加入最多 4 款同屏对比。`,
      keywords: [`${wifi} 路由器`, `${wifi} 路由器推荐`, `${wifi} 路由器参数`, '路由器对比'],
      path: '/routers',
      noindex: true,
      imageAlt: `${wifi} 路由器参数列表`,
    });
  }

  if (query) {
    return buildPageMetadata({
      title: `路由器搜索：${query}`,
      description: `在 RouterSpec ${ROUTER_COUNT} 款路由器中搜索「${query}」，匹配品牌、型号、无线标准、端口与功能标签。`,
      path: '/routers',
      noindex: true,
      keywords: [`路由器搜索 ${query}`, `${query} 路由器`, '路由器参数查询'],
      imageAlt: `RouterSpec 路由器搜索结果：${query}`,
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
  searchParams: Promise<{
    brand?: string | string[];
    wifi?: string | string[];
    q?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.brand) ? params.brand[0] : params.brand;
  // URL 参数白名单校验：非法品牌一律回退为「全部」
  const initialBrand = raw && brands.includes(raw) ? raw : null;
  const rawWifi = Array.isArray(params.wifi) ? params.wifi[0] : params.wifi;
  const initialStandard = rawWifi && wifiStandards.includes(rawWifi) ? rawWifi : null;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const initialSearch = rawQuery?.trim().slice(0, 80) ?? '';
  return (
    <>
      <RouterCollectionJsonLd
        name="路由器大全"
        description={`RouterSpec 收录 ${ROUTER_COUNT} 款路由器，覆盖 ${WIFI7_COUNT} 款 WiFi 7、${WIFI6_COUNT} 款 WiFi 6 与 ${BRAND_COUNT} 个品牌。`}
        path="/routers"
        count={ROUTER_COUNT}
        dateModified="2026-12-12"
      />
      <RoutersContent
        initialBrand={initialBrand}
        initialStandard={initialStandard}
        initialSearch={initialSearch}
      />
    </>
  );
}
