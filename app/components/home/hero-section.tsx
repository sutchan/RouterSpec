// Filename: components/home/hero-section.tsx
// Version: v0.13.56

'use client';

import Link from 'next/link';
import { ArrowRight, Search, Zap } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { ShareButton } from '@/components/share-button';
import { buildCompareHref } from '@/lib/compare-link';

const QUICK_LINKS = [
  { label: 'WiFi 7', href: '/routers?wifi=WiFi+7' },
  { label: 'WiFi 6', href: '/routers?wifi=WiFi+6' },
  { label: '2.5G', href: '/routers?q=2.5G' },
  { label: '10G', href: '/routers?q=10G' },
  { label: 'Mesh', href: '/routers?q=Mesh' },
];

export function HeroSection({
  routerCount,
  brandCount,
}: {
  routerCount: number;
  brandCount: number;
}) {
  const { t, interpolate } = useTranslation();
  return (
    <section id="hero-section" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-brand-50/30 dark:from-zinc-900 dark:via-zinc-950 dark:to-brand-950/10" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(circle, #059669 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute right-12 top-12 hidden h-64 w-64 rounded-full border-[6px] border-brand-400/20 dark:border-brand-400/10 sm:block sm:h-80 sm:w-80" />
      <div className="absolute right-20 top-20 hidden h-48 w-48 rounded-full border-[4px] border-brand-500/15 dark:border-brand-500/8 sm:block sm:h-60 sm:w-60" />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full border-[8px] border-brand-300/10 dark:border-brand-300/5" />

      <div className="page-container relative z-10 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto w-full text-center">
          <div className="animate-slide-up stagger-1 mb-5 inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
            <Zap className="h-4 w-4" />
            {interpolate(t('hero.badge'), { count: routerCount, brands: brandCount })}
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-balance text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.1]">
            <span className="mb-3 block text-[11px] font-bold uppercase tracking-[0.24em] text-brand-700 dark:text-brand-400">
              RouterSpec
            </span>
            {t('hero.title')}
          </h1>

          <p className="animate-slide-up stagger-3 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg lg:text-xl dark:text-zinc-400">
            {t('hero.subtitle')}
          </p>

          <form
            id="home-search-form"
            action="/routers"
            method="get"
            role="search"
            className="animate-slide-up stagger-4 mx-auto mt-6 max-w-2xl rounded-2xl border border-white/70 bg-white/90 p-2 shadow-lg shadow-zinc-900/5 backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-900/80"
          >
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                />
                <label htmlFor="home-router-search" className="sr-only">
                  {t('hero.searchPlaceholder')}
                </label>
                <input
                  id="home-router-search"
                  name="q"
                  type="search"
                  autoComplete="off"
                  placeholder={t('hero.searchPlaceholder')}
                  className="w-full rounded-xl border border-zinc-200 bg-white py-3 pr-3 pl-10 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                {t('hero.searchButton')}
              </button>
            </div>
          </form>

          <div
            id="hero-quick-links"
            className="animate-slide-up stagger-5 mt-4 flex flex-nowrap items-center justify-start gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible sm:pb-0"
          >
            <span className="hidden text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:inline">
              {t('hero.quickLabel')}
            </span>
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full border border-zinc-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-brand-300 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-brand-700 dark:hover:text-brand-300"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div
            id="hero-cta-group"
            className="animate-slide-up stagger-6 mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:gap-4"
          >
            <Link
              id="hero-browse-routers"
              href="/routers"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 active:scale-[0.98] sm:w-auto"
            >
              {t('hero.browse')}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              id="hero-start-compare"
              href={buildCompareHref(['xiaomi-be7200-pro', 'tp-link-tl-7dr6460'])}
              className="w-full rounded-full border border-zinc-200 bg-white px-8 py-3.5 text-base font-semibold text-zinc-700 transition-all hover:bg-zinc-50 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:bg-zinc-800 sm:w-auto"
            >
              {t('hero.startCompare')}
            </Link>
          </div>

          <div className="animate-slide-up stagger-6 mt-4 flex justify-center">
            <ShareButton />
          </div>
        </div>
      </div>
    </section>
  );
}
