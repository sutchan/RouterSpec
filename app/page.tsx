// Filename: app/page.tsx
// Version: v0.13.53

import type { Metadata } from 'next';
import { routerSummaries, brands } from '@/lib/summaries';
import { routers } from '@/lib/data';
import { BRAND_PROFILES } from '@/lib/brand-profiles';
import { routerImageMap } from '@/lib/router-image-map';
import { WebPageJsonLd } from '@/components/json-ld';
import { HomeFaqJsonLd, HomeItemListJsonLd } from '@/components/home/home-json-ld';
import { HeroSection } from '@/components/home/hero-section';
import { StatsSection } from '@/components/home/stats-section';
import { ScenariosSection } from '@/components/home/scenarios-section';
import { CompareTeaser } from '@/components/home/compare-teaser';
import { BrandShowcaseSection } from '@/components/home/brand-showcase-section';
import { FeaturedSection } from '@/components/home/featured-section';
import { FaqSection } from '@/components/home/faq-section';
import { buildPageMetadata } from '@/lib/seo';
import type { RouterSpec } from '@/lib/types/router';
import type { RouterSummary } from '@/lib/types/router-summary';

const ROUTER_COUNT = routerSummaries.length;
const BRAND_COUNT = brands.length;
const WIFI7_COUNT = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 7').length;
const WIFI6_COUNT = routerSummaries.filter((router) => router.wifi_standard === 'WiFi 6').length;
const MULTIGIG_COUNT = routerSummaries.filter((router) =>
  [router.ports, ...router.features].some((value) => /2\.5G/i.test(value)),
).length;
const MESH_COUNT = routerSummaries.filter((router) =>
  router.features.some((feature) => /mesh/i.test(feature)),
).length;
const IMAGE_COUNT = Object.keys(routerImageMap).length;
const UPDATED_AT = '2026-12-12';

const FEATURED_IDS = [
  'xiaomi-be7200-pro',
  'huawei-q7-electric',
  'tp-link-tl-7dr6460',
  'asus-rog-strix-gs-be7200',
] as const;
const COMPARE_IDS = ['xiaomi-be7200-pro', 'tp-link-tl-7dr6460'] as const;

const HOME_TITLE = `RouterSpec：路由器参数查询与对比（${ROUTER_COUNT} 款机型）`;
const HOME_DESCRIPTION = `RouterSpec 收录 ${ROUTER_COUNT} 款路由器、${BRAND_COUNT} 个品牌，覆盖 ${WIFI7_COUNT} 款 WiFi 7 与 ${WIFI6_COUNT} 款 WiFi 6 机型。按品牌、型号、2.5G/10G 端口搜索，查询 CPU、内存与无线速率，并支持最多 4 款同屏对比。`;
const HOME_FAQ = [
  {
    q: 'RouterSpec 是什么？',
    a: `RouterSpec 是开源的路由器硬件参数查询与对比平台，当前收录 ${ROUTER_COUNT} 款机型、${BRAND_COUNT} 个品牌，覆盖 WiFi 7/6E/6/5 与无 WiFi 的企业网关。`,
  },
  {
    q: '数据来自哪里？',
    a: '优先采用厂商官网、官方规格书、官方商店与授权零售页；无法核实的参数标注为「官方未公布」，不使用 AI 图或近似型号冒充。',
  },
  {
    q: '多久更新一次？',
    a: `按新品发布与数据审计持续更新；最近一次更新为 ${UPDATED_AT}，会同步新增机型、修正参数与重建索引。`,
  },
  {
    q: '最多能对比几款？',
    a: '最多 4 款同屏对比，支持复制含机型 ID 的链接分享；对比页会高亮差异项。',
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  keywords: [
    '路由器参数查询',
    '路由器规格大全',
    '路由器对比',
    'WiFi 7 路由器',
    'WiFi 6 路由器',
    '2.5G 路由器',
    'RouterSpec',
  ],
  path: '/',
  absoluteTitle: true,
  socialTitle: `RouterSpec - 路由器硬件参数查询与对比（${ROUTER_COUNT} 款）`,
  imageAlt: `RouterSpec：${ROUTER_COUNT} 款路由器参数查询与对比`,
});

// 服务端聚合品牌与机型信息，客户端组件只接收可序列化 props
export default function Home() {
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

  const brandShowcase = Array.from(brandMap.values())
    .sort((a, b) => b.count - a.count || a.brand.localeCompare(b.brand))
    .map((item) => {
      const profile = BRAND_PROFILES.find((entry) => entry.brand === item.brand);
      return {
        ...item,
        href: profile
          ? `/brands/${profile.slug}`
          : `/routers?brand=${encodeURIComponent(item.brand)}`,
      };
    });

  const featured = FEATURED_IDS.map((id) =>
    routerSummaries.find((router) => router.id === id),
  ).filter((router): router is RouterSummary => router !== undefined);

  const compareLeft = routers.find((router) => router.id === COMPARE_IDS[0]);
  const compareRight = routers.find((router) => router.id === COMPARE_IDS[1]);
  const comparePair =
    compareLeft && compareRight ? ([compareLeft, compareRight] as [RouterSpec, RouterSpec]) : null;

  return (
    <>
      <WebPageJsonLd
        name="RouterSpec"
        description={HOME_DESCRIPTION}
        path="/"
        breadcrumbs={[{ name: '首页', path: '/' }]}
        dateModified={UPDATED_AT}
      />
      <HomeItemListJsonLd routers={featured} updatedAt={UPDATED_AT} />
      <HomeFaqJsonLd items={HOME_FAQ} />
      <div id="home-page" className="space-y-0">
        <HeroSection routerCount={ROUTER_COUNT} brandCount={BRAND_COUNT} />
        <StatsSection
          routerCount={ROUTER_COUNT}
          brandCount={BRAND_COUNT}
          wifi7Count={WIFI7_COUNT}
          imageCount={IMAGE_COUNT}
          updatedAt={UPDATED_AT}
        />
        <FeaturedSection routers={featured} />
        <ScenariosSection
          counts={{
            wifi7: WIFI7_COUNT,
            multigig: MULTIGIG_COUNT,
            mesh: MESH_COUNT,
            value: WIFI6_COUNT,
          }}
        />
        {comparePair ? <CompareTeaser pair={comparePair} /> : null}
        <BrandShowcaseSection brands={brandShowcase} totalCount={BRAND_COUNT} />
        <FaqSection routerCount={ROUTER_COUNT} brandCount={BRAND_COUNT} updatedAt={UPDATED_AT} />
      </div>
    </>
  );
}
