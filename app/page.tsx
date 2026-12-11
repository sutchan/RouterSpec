// Filename: app/page.tsx
// Version: v0.13.49

import type { Metadata } from 'next';
import { routerSummaries, brands } from '@/lib/summaries';
import { routers } from '@/lib/data';
import { BRAND_PROFILES } from '@/lib/brand-profiles';
import { WebPageJsonLd } from '@/components/json-ld';
import { HeroSection } from '@/components/home/hero-section';
import { StatsSection } from '@/components/home/stats-section';
import { FeaturesSection } from '@/components/home/features-section';
import { BrandShowcaseSection } from '@/components/home/brand-showcase-section';
import { FeaturedSection } from '@/components/home/featured-section';
import { buildPageMetadata } from '@/lib/seo';

const ROUTER_COUNT = routerSummaries.length;
const BRAND_COUNT = brands.length;
const WIFI7_COUNT = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 7').length;
const WIFI6_COUNT = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 6').length;
const HOME_TITLE = 'RouterSpec：路由器参数查询与对比（222 款机型）';
const HOME_DESCRIPTION = `RouterSpec 收录 ${ROUTER_COUNT} 款路由器、${BRAND_COUNT} 个品牌，覆盖 ${WIFI7_COUNT} 款 WiFi 7 与 ${WIFI6_COUNT} 款 WiFi 6 机型。查询 CPU、内存、无线速率与 2.5G/10G 端口，并支持最多 4 款同屏对比。`;

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: [
    '路由器参数查询',
    '路由器规格大全',
    '路由器对比',
    'WiFi 7 路由器',
    'WiFi 6 路由器',
    'RouterSpec',
  ],
  path: '/',
  absoluteTitle: true,
  socialTitle: 'RouterSpec - 路由器硬件参数查询与对比',
  imageAlt: `RouterSpec：${ROUTER_COUNT} 款路由器参数查询与对比`,
});

// 服务端聚合品牌信息，客户端组件只接收可序列化 props
export default function Home() {
  const specCount = Object.keys(routers[0] ?? {}).length;
  const brandMap = new Map<string, { brand: string; brandZh: string; count: number }>();
  for (const router of routerSummaries) {
    const entry = brandMap.get(router.brand) ?? {
      brand: router.brand,
      brandZh: router.brand_zh,
      count: 0,
    };
    entry.count += 1;
    brandMap.set(router.brand, entry);
  }

  const brandShowcase = Array.from(brandMap.values()).map((item) => {
    const profile = BRAND_PROFILES.find((entry) => entry.brand === item.brand);
    return {
      ...item,
      href: profile
        ? `/brands/${profile.slug}`
        : `/routers?brand=${encodeURIComponent(item.brand)}`,
    };
  });

  return (
    <>
      <WebPageJsonLd
        name={HOME_TITLE.replace('（222 款机型）', '')}
        description={HOME_DESCRIPTION}
        path="/"
        breadcrumbs={[{ name: '首页', path: '/' }]}
        dateModified="2026-12-11"
      />
      <div id="home-page" className="space-y-0">
        <HeroSection routerCount={ROUTER_COUNT} brandCount={BRAND_COUNT} />
        <StatsSection routerCount={ROUTER_COUNT} brandCount={BRAND_COUNT} specCount={specCount} />
        <FeaturesSection />
        <BrandShowcaseSection brands={brandShowcase} />
        <FeaturedSection routers={routerSummaries.slice(0, 4)} />
      </div>
    </>
  );
}
