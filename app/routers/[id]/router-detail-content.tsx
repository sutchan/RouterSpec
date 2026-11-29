// Filename: app/routers/[id]/router-detail-content.tsx
// Version: v0.13.25

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { SpecTable } from '@/components/spec-table';
import { Reviews } from '@/components/reviews';
import { ProductJsonLd } from '@/components/json-ld';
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
      <div id="router-detail-page" className="mx-auto max-w-5xl space-y-6 px-4 sm:space-y-8">
        <nav
          id="breadcrumb-nav"
          aria-label="Breadcrumb"
          className="flex items-center text-xs text-zinc-500 sm:text-sm dark:text-zinc-400"
        >
          <ol className="flex items-center gap-1.5 sm:gap-2">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                {t('nav.home')}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/routers"
                className="transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                {t('nav.allRouters')}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-600 dark:text-zinc-300" aria-current="page">
              {router.name}
            </li>
          </ol>
        </nav>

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
