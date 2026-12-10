// Filename: app/components/info-page.tsx
// Version: v0.13.45

import { InfoPageContent } from '@/components/info-page-content';
import { INFO_PAGE_PATHS, type InfoPageKey } from '@/lib/info-page-config';
import { INFO_PAGE_SEO } from '@/lib/info-page-seo';
import { absoluteUrl } from '@/lib/site';

export function InfoPage({ pageKey }: { pageKey: InfoPageKey }) {
  const seo = INFO_PAGE_SEO[pageKey];
  const path = INFO_PAGE_PATHS[pageKey];
  const url = absoluteUrl(path);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': pageKey === 'about' ? 'AboutPage' : 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: seo.title,
        description: seo.description,
        inLanguage: 'zh-CN',
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${absoluteUrl('/')}#website`,
          name: 'RouterSpec',
          url: absoluteUrl('/'),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: '首页',
            item: absoluteUrl('/'),
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: seo.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        id={`${pageKey}-jsonld`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <InfoPageContent pageKey={pageKey} />
    </>
  );
}
