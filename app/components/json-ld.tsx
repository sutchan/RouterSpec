// Filename: components/json-ld.tsx
// Version: v0.10.0

import { routers } from '@/lib/data';

/**
 * Sanitize JSON-LD string to prevent script injection.
 * Escapes closing script tags which could prematurely end the script block.
 */
function sanitizeForJsonLd(json: string): string {
  return json.replace(/<\/script>/gi, '<\\/script>');
}

export function WebsiteJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'RouterSpec',
    alternateName: 'RouterSpec - 路由器硬件参数数据库',
    url: 'https://routerspec.example.com',
    description: '专业的路由器硬件参数数据库，支持 103 款路由器、15 个品牌的参数对比。',
    inLanguage: ['zh-CN', 'en-US'],
    isAccessibleForFree: 'https://schema.org/Free',
    about: {
      '@type': 'Thing',
      name: '路由器参数对比',
      description: '路由器硬件规格查询与对比工具',
    },
    audience: {
      '@type': 'Audience',
      name: '路由器用户、技术爱好者',
    },
    publisher: {
      '@type': 'Organization',
      name: 'RouterSpec',
      url: 'https://routerspec.example.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://routerspec.example.com/icon.svg',
        width: 512,
        height: 512,
      },
      sameAs: [
        'https://github.com/sutchan',
      ],
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://routerspec.example.com/routers?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: 'https://routerspec.example.com',
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizeForJsonLd(JSON.stringify(schema)) }}
    />
  );
}

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'RouterSpec',
    url: 'https://routerspec.example.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://routerspec.example.com/icon.svg',
    },
    description: '专业的路由器硬件参数数据库和对比工具',
    foundingDate: '2024',
    foundingLocation: {
      '@type': 'Place',
      name: 'Shanghai, China',
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 31.2304,
        longitude: 121.4737,
      },
    },
    sameAs: [
      'https://github.com/sutchan',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['Chinese', 'English'],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizeForJsonLd(JSON.stringify(schema)) }}
    />
  );
}

export function ProductJsonLd({ routerId }: { routerId: string }) {
  const router = routers.find((r) => r.id === routerId);

  if (!router) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${router.brand} ${router.model}`,
    description: `${router.brand} ${router.model} 路由器，${router.wifi_standard} WiFi，无线速率 ${router.wireless_speed}，CPU: ${router.cpu}，内存: ${router.ram}。`,
    image: 'https://routerspec.example.com/images/router-placeholder.png',
    brand: {
      '@type': 'Brand',
      name: router.brand,
    },
    category: `WiFi Router - ${router.wifi_standard}`,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'CNY',
      lowPrice: parsePrice(router.price_range),
      highPrice: parsePrice(router.price_range) * 1.5,
      offerCount: 1,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.5',
      reviewCount: '10',
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'WiFi Standard',
        value: router.wifi_standard,
      },
      {
        '@type': 'PropertyValue',
        name: 'CPU',
        value: router.cpu,
      },
      {
        '@type': 'PropertyValue',
        name: 'RAM',
        value: router.ram,
      },
      {
        '@type': 'PropertyValue',
        name: 'Flash',
        value: router.flash,
      },
      {
        '@type': 'PropertyValue',
        name: 'Wireless Speed',
        value: router.wireless_speed,
      },
      {
        '@type': 'PropertyValue',
        name: 'Chipset',
        value: router.chipset,
      },
      {
        '@type': 'PropertyValue',
        name: 'Ports',
        value: router.ports,
      },
      {
        '@type': 'PropertyValue',
        name: 'Antennas',
        value: router.antennas,
      },
      {
        '@type': 'PropertyValue',
        name: 'Release Date',
        value: router.release_date,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: sanitizeForJsonLd(JSON.stringify(schema)) }}
    />
  );
}

function parsePrice(priceRange: string): number {
  const match = priceRange.match(/\d+/);
  return match ? parseInt(match[0]) : 0;
}
