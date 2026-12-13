// Filename: app/components/json-ld/product-json-ld.tsx
// Version: v0.13.56

import type { RouterSpec } from '@/lib/types/router';
import { parsePrice, parsePriceHigh } from '@/lib/parse-price';
import { absoluteUrl } from '@/lib/site';
import { getRouterImage, hasRouterImage } from '@/lib/router-images';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import { JsonLdScript } from './schema-utils';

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
