// Filename: app/components/json-ld.tsx
// Version: v0.13.55

import type { RouterSpec } from '@/lib/types/router';
import { parsePrice, parsePriceHigh } from '@/lib/parse-price';
import { absoluteUrl } from '@/lib/site';
import { getRouterImage, hasRouterImage } from '@/lib/router-images';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';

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
  wifi7Count,
  wifi6Count,
}: {
  routerCount: number;
  brandCount: number;
  wifi7Count: number;
  wifi6Count: number;
}) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${absoluteUrl('/')}#website`,
        name: 'RouterSpec',
        alternateName: 'RouterSpec - 路由器硬件参数数据库',
        url: absoluteUrl('/'),
        description: `路由器规格大全：收录 ${routerCount} 款路由器、${brandCount} 个品牌的硬件参数，其中 ${wifi7Count} 款 WiFi 7、${wifi6Count} 款 WiFi 6；支持筛选、详情查询与最多 4 款同屏对比。`,
        inLanguage: 'zh-CN',
        isAccessibleForFree: true,
        publisher: { '@id': `${absoluteUrl('/')}#organization` },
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
        '@id': `${absoluteUrl('/')}#organization`,
        name: 'RouterSpec',
        url: absoluteUrl('/'),
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl('/apple-touch-icon.png'),
          width: 180,
          height: 180,
        },
        description: '开源的路由器硬件参数数据库、筛选工具与同屏对比工具。',
        sameAs: ['https://github.com/sutchan/RouterSpec'],
        knowsLanguage: ['zh-CN', 'zh-Hant', 'en'],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          url: 'https://github.com/sutchan/RouterSpec/issues',
          availableLanguage: ['Chinese', 'English'],
        },
      }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

export function WebPageJsonLd({
  name,
  description,
  path,
  type = 'WebPage',
  breadcrumbs = [],
  dateModified,
}: {
  name: string;
  description: string;
  path: string;
  type?: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ItemPage';
  breadcrumbs?: BreadcrumbItem[];
  dateModified?: string;
}) {
  const url = absoluteUrl(path);
  const graph: Record<string, unknown>[] = [
    {
      '@type': type,
      '@id': `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': `${absoluteUrl('/')}#website` },
      about: { '@id': `${absoluteUrl('/')}#organization` },
      ...(dateModified ? { dateModified } : {}),
    },
  ];
  if (breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    });
  }
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@graph': graph,
      }}
    />
  );
}

export function RouterCollectionJsonLd({
  name,
  description,
  path,
  count,
  dateModified,
}: {
  name: string;
  description: string;
  path: string;
  count: number;
  dateModified?: string;
}) {
  const url = absoluteUrl(path);
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        url,
        name,
        description,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${absoluteUrl('/')}#website` },
        about: { '@type': 'Thing', name: '无线路由器' },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: count,
          itemListOrder: 'https://schema.org/ItemListOrderDescending',
          name: `路由器机型列表（${count} 款）`,
        },
        audience: {
          '@type': 'Audience',
          audienceType: '路由器购买者、家庭网络用户、网络爱好者',
        },
        ...(dateModified ? { dateModified } : {}),
      }}
    />
  );
}

export function ProductJsonLd({ router }: { router: RouterSpec }) {
  const url = absoluteUrl(`/routers/${router.id}`);
  const displayName = getRouterDisplayName(router, 'zh');
  const descriptor = getRouterDescriptor(router, 'zh');
  const lowPrice = parsePrice(router.price_range);
  const highPrice = parsePriceHigh(router.price_range);
  const hasPrice = lowPrice > 0 || highPrice > 0;

  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            '@id': `${url}#product`,
            name: displayName,
            description: `${displayName}${descriptor ? `（${descriptor}）` : ''}，${router.wifi_standard}，无线速率 ${router.wireless_speed}，CPU: ${router.cpu}，内存: ${router.ram}，接口: ${router.ports}。`,
            // 只有确认过的官网图才写入结构化数据，不用站点图标冒充商品图
            ...(hasRouterImage(router.id)
              ? { image: getRouterImage(router.id, router.brand) }
              : {}),
            url,
            mainEntityOfPage: { '@id': `${url}#webpage` },
            brand: { '@type': 'Brand', name: router.brand },
            category: `WiFi Router - ${router.wifi_standard}`,
            ...(hasPrice
              ? {
                  offers: {
                    '@type': 'AggregateOffer',
                    priceCurrency: 'CNY',
                    lowPrice,
                    highPrice: highPrice || lowPrice,
                    offerCount: 1,
                    url,
                    availability: 'https://schema.org/InStock',
                  },
                }
              : {}),
            additionalProperty: [
              { '@type': 'PropertyValue', name: 'WiFi 标准', value: router.wifi_standard },
              { '@type': 'PropertyValue', name: 'CPU', value: router.cpu },
              { '@type': 'PropertyValue', name: '内存', value: router.ram },
              { '@type': 'PropertyValue', name: '闪存', value: router.flash },
              { '@type': 'PropertyValue', name: '无线速率', value: router.wireless_speed },
              { '@type': 'PropertyValue', name: '芯片方案', value: router.chipset },
              { '@type': 'PropertyValue', name: '端口', value: router.ports },
              { '@type': 'PropertyValue', name: '天线', value: router.antennas },
              { '@type': 'PropertyValue', name: '发布时间', value: router.release_date },
              { '@type': 'PropertyValue', name: '参考价', value: router.price_range },
            ],
          },
          {
            '@type': 'WebPage',
            '@id': `${url}#webpage`,
            url,
            name: `${displayName} ${descriptor} 参数、端口与价格 | RouterSpec`,
            description: `${displayName}（${descriptor}）的完整硬件规格与参考价。`,
            inLanguage: 'zh-CN',
            isPartOf: { '@id': `${absoluteUrl('/')}#website` },
            primaryImageOfPage: hasRouterImage(router.id)
              ? { '@type': 'ImageObject', url: getRouterImage(router.id, router.brand) }
              : { '@id': `${absoluteUrl('/')}#organization` },
            mainEntity: { '@id': `${url}#product` },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${url}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: '首页', item: absoluteUrl('/') },
              {
                '@type': 'ListItem',
                position: 2,
                name: '路由器大全',
                item: absoluteUrl('/routers'),
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: displayName,
                item: url,
              },
            ],
          },
        ],
      }}
    />
  );
}
