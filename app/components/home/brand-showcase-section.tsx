// Filename: components/home/brand-showcase-section.tsx
// Version: v0.13.24

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

interface BrandShowcaseItem {
  brand: string;
  brandZh: string;
  count: number;
  image: string;
  href: string;
}

export function BrandShowcaseSection({ brands }: { brands: BrandShowcaseItem[] }) {
  const { t } = useTranslation();
  return (
    <section id="brand-showcase-section" className="bg-zinc-50 py-16 dark:bg-zinc-950/50 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {t('brandShowcase.title')}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-zinc-500">
              {t('brandShowcase.subtitle')}
            </p>
          </div>
          <Link
            href="/routers"
            className="group flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-500 dark:text-brand-400"
          >
            {t('brandShowcase.viewAll')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div
          id="brand-showcase-grid"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
        >
          {brands.map((b) => (
            <Link
              key={b.brand}
              href={b.href}
              id="brand-showcase-card"
              className="group flex flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-center transition-all duration-300 hover:border-brand-500/40 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-brand-500/40 sm:p-6"
            >
              <div className="relative flex h-16 w-full items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800/60 sm:h-20">
                <Image
                  src={b.image}
                  alt={b.brandZh}
                  fill
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <div className="text-sm font-bold text-zinc-900 dark:text-white sm:text-base">
                  {b.brandZh}
                </div>
                <div className="text-xs text-zinc-400">{b.brand}</div>
                <div className="mt-1 text-xs font-medium text-brand-600 dark:text-brand-400">
                  {b.count} 款
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
