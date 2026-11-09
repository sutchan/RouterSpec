// Filename: app/page.tsx
// Version: v0.13.24

import { routerSummaries, brands } from '@/lib/summaries';
import { getBrandImage } from '@/lib/brand-config';
import { routers } from '@/lib/data';
import { HeroSection } from '@/components/home/hero-section';
import { StatsSection } from '@/components/home/stats-section';
import { FeaturesSection } from '@/components/home/features-section';
import { BrandShowcaseSection } from '@/components/home/brand-showcase-section';
import { FeaturedSection } from '@/components/home/featured-section';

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

  const brandShowcase = Array.from(brandMap.values()).map((item) => ({
    ...item,
    image: getBrandImage(item.brand),
    href: `/routers?brand=${encodeURIComponent(item.brand)}`,
  }));

  return (
    <div id="home-page" className="space-y-0">
      <HeroSection routerCount={routerSummaries.length} brandCount={brands.length} />
      <StatsSection
        routerCount={routerSummaries.length}
        brandCount={brands.length}
        specCount={specCount}
      />
      <FeaturesSection />
      <BrandShowcaseSection brands={brandShowcase} />
      <FeaturedSection routers={routerSummaries.slice(0, 4)} />
    </div>
  );
}
