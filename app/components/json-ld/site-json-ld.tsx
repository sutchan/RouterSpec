// Filename: app/components/json-ld/site-json-ld.tsx
// Version: v0.13.56

import { absoluteUrl } from '@/lib/site';
import { JsonLdScript } from './schema-utils';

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
