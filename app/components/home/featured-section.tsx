// Filename: app/components/home/featured-section.tsx
// Version: v0.13.29

'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import type { RouterSummary } from '@/lib/types/router-summary';
import { RouterCard } from '@/components/router-card';

export function FeaturedSection({ routers }: { routers: RouterSummary[] }) {
  const { t } = useTranslation();
  return (
    <section id="featured-routers-section" className="bg-white py-12 dark:bg-zinc-950 sm:py-16">
      <div className="page-container">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {t('featured.title')}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {t('featured.subtitle')}
            </p>
          </div>
          <Link
            href="/routers"
            className="group flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-500 dark:text-brand-400"
          >
            {t('featured.viewAll')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div
          id="featured-grid"
          className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {routers.map((router, index) => (
            <div key={router.id} className={index >= 2 ? 'hidden sm:block' : ''}>
              <RouterCard router={router} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
