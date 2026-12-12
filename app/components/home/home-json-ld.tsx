// Filename: app/components/home/home-json-ld.tsx
// Version: v0.13.55

import { absoluteUrl } from '@/lib/site';
import { getRouterDisplayName } from '@/lib/router-name';
import type { RouterSummary } from '@/lib/types/router-summary';

function JsonLdScript({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function HomeItemListJsonLd({
  routers,
  updatedAt,
}: {
  routers: RouterSummary[];
  updatedAt: string;
}) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        '@id': `${absoluteUrl('/')}#new-2026`,
        name: 'RouterSpec 2026 新收录路由器',
        description:
          'RouterSpec 首页展示的 2026 年 WiFi 7 路由器，可直接进入详情页查看完整硬件参数。',
        numberOfItems: routers.length,
        dateModified: updatedAt,
        itemListElement: routers.map((router, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: absoluteUrl(`/routers/${router.id}`),
          name: getRouterDisplayName(router, 'zh'),
        })),
      }}
    />
  );
}

export function HomeFaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLdScript
      schema={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${absoluteUrl('/')}#faq`,
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }}
    />
  );
}
