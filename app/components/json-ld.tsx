// Filename: app/components/json-ld.tsx
// Version: v0.13.29

import type { RouterSpec } from '@/lib/types/router';
import { parsePrice, parsePriceHigh } from '@/lib/parse-price';
import { absoluteUrl } from '@/lib/site';
import { getRouterImage, hasRouterImage } from '@/lib/router-images';

// JSON-LD 中所有 `<` 统一转义，避免任意字符串提前闭合 script 标签
function sanitizeForJsonLd(json: string): string {
  return json.replace(/</g, '\\u003c');
}

function JsonLdScript({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizeForJsonLd(JSON.stringify(schema)) }}
    />
  );
}

export function WebsiteJsonLd({
  routerCount,
  brandCount,
}: {
  routerCount: number;
  brandCount: number;
}) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'RouterSpec',
        alternateName: 'RouterSpec - 路由器硬件参数数据库',
        url: absoluteUrl('/'),
        description: `专业的路由器硬件参数数据库，支持 ${routerCount} 款路由器、${brandCount} 个品牌的参数对比。`,
        inLanguage: ['zh', 'zh-Hant', 'en'],
        isAccessibleForFree: 'https://schema.org/Free',
        publisher: {
          '@type': 'Organization',
          name: 'RouterSpec',
          url: absoluteUrl('/'),
          logo: { '@type': 'ImageObject', url: absoluteUrl('/icon.svg') },
        },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: '首页', item: absoluteUrl('/') },
          ],
        },
      }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'RouterSpec',
        url: absoluteUrl('/'),
        logo: { '@type': 'ImageObject', url: absoluteUrl('/icon.svg') },
        description: '专业的路由器硬件参数数据库和对比工具',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          availableLanguage: ['Chinese', 'English'],
        },
      }}
    />
  );
}

export function ProductJsonLd({ router }: { router: RouterSpec }) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${router.brand} ${router.model}`,
        description: `${router.brand} ${router.model} 路由器，${router.wifi_standard} WiFi，无线速率 ${router.wireless_speed}，CPU: ${router.cpu}，内存: ${router.ram}。`,
        // 只有确认过的官网图才写入结构化数据，不用站点图标冒充商品图
        ...(hasRouterImage(router.id) ? { image: getRouterImage(router.id, router.brand) } : {}),
        url: absoluteUrl(`/routers/${router.id}`),
        brand: { '@type': 'Brand', name: router.brand },
        category: `WiFi Router - ${router.wifi_standard}`,
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'CNY',
          lowPrice: parsePrice(router.price_range),
          highPrice: parsePriceHigh(router.price_range),
          offerCount: 1,
        },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'WiFi Standard', value: router.wifi_standard },
          { '@type': 'PropertyValue', name: 'CPU', value: router.cpu },
          { '@type': 'PropertyValue', name: 'RAM', value: router.ram },
          { '@type': 'PropertyValue', name: 'Flash', value: router.flash },
          { '@type': 'PropertyValue', name: 'Wireless Speed', value: router.wireless_speed },
          { '@type': 'PropertyValue', name: 'Chipset', value: router.chipset },
          { '@type': 'PropertyValue', name: 'Ports', value: router.ports },
          { '@type': 'PropertyValue', name: 'Antennas', value: router.antennas },
          { '@type': 'PropertyValue', name: 'Release Date', value: router.release_date },
        ],
      }}
    />
  );
}
