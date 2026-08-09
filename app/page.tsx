// Filename: app/page.tsx
// Version: v0.13.15

'use client';

import { useMemo } from 'react';
import { routers, brands } from '@/lib/data';
import { HeroSection } from '@/components/home/hero-section';
import { StatsSection } from '@/components/home/stats-section';
import { FeaturesSection } from '@/components/home/features-section';
import { BrandShowcaseSection } from '@/components/home/brand-showcase-section';
import { FeaturedSection } from '@/components/home/featured-section';

export default function Home() {
  // 品牌展示区：派生品牌信息（英文、中文名、主图、数量）
  const brandShowcase = useMemo(() => {
    const map = new Map<string, { brand: string; brandZh: string; count: number }>();
    for (const r of routers) {
      const entry = map.get(r.brand) || { brand: r.brand, brandZh: r.brand_zh, count: 0 };
      entry.count += 1;
      map.set(r.brand, entry);
    }
    return Array.from(map.values()).map((b) => ({
      ...b,
      image: `/images/routers/${b.brand.toLowerCase()}.svg`,
      href: `/routers?brand=${encodeURIComponent(b.brand)}`,
    }));
  }, []);

  const featuredRouters = routers.slice(0, 4);

  return (
    <div id="home-page" className="space-y-0">
      <HeroSection routerCount={routers.length} brandCount={brands.length} />
      <StatsSection routerCount={routers.length} brandCount={brands.length} />
      <FeaturesSection />
      <BrandShowcaseSection brands={brandShowcase} />
      <FeaturedSection routers={featuredRouters} />
    </div>
  );
}
