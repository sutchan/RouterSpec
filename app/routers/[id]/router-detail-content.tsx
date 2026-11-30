// Filename: app/routers/[id]/router-detail-content.tsx
// Version: v0.13.28

'use client';

import { useTranslation } from '@/context/translation-context';
import { SpecTable } from '@/components/spec-table';
import { Reviews } from '@/components/reviews';
import { ProductJsonLd } from '@/components/json-ld';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import type { RouterSpec } from '@/lib/types/router';
import { RouterHero } from './router-hero';

interface RouterDetailContentProps {
  router: RouterSpec;
}

export function RouterDetailContent({ router }: RouterDetailContentProps) {
  const { t } = useTranslation();

  return (
    <>
      <ProductJsonLd router={router} />
      <div id="router-detail-page" className="page-container space-y-6 sm:space-y-8">
        <PageBreadcrumb
          id="breadcrumb-nav"
          items={[
            { label: t('nav.home'), href: '/' },
            { label: t('nav.allRouters'), href: '/routers' },
            { label: router.name },
          ]}
        />

        <RouterHero router={router} />

        <section
          id="router-specs-section"
          className="space-y-3 sm:space-y-4"
          aria-labelledby="specs-heading"
        >
          <h2
            id="specs-heading"
            className="border-b border-zinc-200 pb-2 text-xl font-bold text-zinc-900 sm:text-2xl dark:border-zinc-800 dark:text-white"
          >
            {t('detail.specs')}
          </h2>
          <SpecTable router={router} />
        </section>

        <section
          id="router-reviews-section"
          className="space-y-3 sm:space-y-4"
          aria-labelledby="reviews-heading"
        >
          <h2
            id="reviews-heading"
            className="border-b border-zinc-200 pb-2 text-xl font-bold text-zinc-900 sm:text-2xl dark:border-zinc-800 dark:text-white"
          >
            {t('detail.reviews')}
          </h2>
          <Reviews routerId={router.id} />
        </section>
      </div>
    </>
  );
}
