// Filename: components/home/brand-showcase-section.tsx
// Version: v0.13.37

'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { getBrandStyle } from '@/lib/brand-config';

interface BrandShowcaseItem {
  brand: string;
  brandZh: string;
  count: number;
  href: string;
}

export function BrandShowcaseSection({
  brands,
  totalCount,
}: {
  brands: BrandShowcaseItem[];
  totalCount: number;
}) {
  const { t, interpolate } = useTranslation();
  const desktopBrands = brands.slice(0, 15);
  const mobileBrands = brands.slice(0, 8);

  const renderBrandCard = (b: BrandShowcaseItem) => {
    const style = getBrandStyle(b.brand);
    const slug = b.brand
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const showLatinName = b.brand.toLowerCase() !== b.brandZh.toLowerCase();

    return (
      <Link
        key={b.brand}
        href={b.href}
        id={`brand-showcase-card-${slug}`}
        className={`group relative flex min-h-[7rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/60 bg-gradient-to-br ${style.gradient} p-4 ring-1 ring-zinc-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/10 dark:border-zinc-700/60 dark:ring-white/5 sm:min-h-[7.75rem] sm:p-5`}
      >
        <div className="flex items-start justify-between gap-2">
          {showLatinName ? (
            <span className={`text-[11px] font-bold uppercase tracking-[0.14em] ${style.text}`}>
              {b.brand}
            </span>
          ) : (
            <span aria-hidden="true" />
          )}
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/60 text-zinc-500 opacity-0 transition-all duration-300 group-hover:opacity-100 dark:bg-white/10 dark:text-zinc-300">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-4">
          <div className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-xl">
            {b.brandZh}
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-white/55 px-2 py-0.5 text-[11px] font-medium text-zinc-600 backdrop-blur-sm dark:bg-white/10 dark:text-zinc-300">
            <span className="h-1 w-1 rounded-full bg-emerald-500" />
            {interpolate(t('brandShowcase.count'), { count: b.count })}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 h-20 w-20 rounded-full bg-white/25 blur-xl dark:bg-white/5"
        />
      </Link>
    );
  };

  return (
    <section
      id="brand-showcase-section"
      className="relative overflow-hidden bg-zinc-50 py-12 dark:bg-zinc-950/50 sm:py-16"
    >
      <div className="page-container">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                {interpolate(t('brandShowcase.brandCount'), { count: totalCount })}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {t('brandShowcase.title')}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {t('brandShowcase.subtitle')}
            </p>
          </div>
          <Link
            href="/brands"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 shadow-sm transition-all hover:border-brand-300 hover:text-brand-700 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-700 dark:hover:text-brand-300 sm:self-auto"
          >
            {t('brandShowcase.viewAll')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div id="brand-showcase-grid-mobile" className="grid grid-cols-2 gap-3 sm:hidden">
          {mobileBrands.map(renderBrandCard)}
        </div>
        <div
          id="brand-showcase-grid"
          className="hidden gap-3 sm:grid sm:grid-cols-3 sm:gap-4 lg:grid-cols-5"
        >
          {desktopBrands.map(renderBrandCard)}
        </div>
      </div>
    </section>
  );
}
