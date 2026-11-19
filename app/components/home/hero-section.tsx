// Filename: components/home/hero-section.tsx
// Version: v0.13.24

'use client';

import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { ShareButton } from '@/components/share-button';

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

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="animate-slide-up stagger-1 mb-8 inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
            <Zap className="h-4 w-4" />
            {interpolate(t('hero.badge'), { count: routerCount, brands: brandCount })}
          </div>

          <h1 className="animate-slide-up stagger-2 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1]">
            {t('hero.title')}
          </h1>

          <p className="animate-slide-up stagger-3 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg lg:text-xl">
            {t('hero.subtitle')}
          </p>

          <div className="animate-slide-up stagger-4 mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/routers"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 active:scale-[0.98] sm:w-auto"
            >
              {t('hero.browse')}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/compare"
              className="w-full rounded-full border border-zinc-200 bg-white px-8 py-3.5 text-base font-semibold text-zinc-700 transition-all hover:bg-zinc-50 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:bg-zinc-800 sm:w-auto"
            >
              {t('hero.startCompare')}
            </Link>
          </div>

          <div className="animate-slide-up stagger-5 mt-6 flex justify-center">
            <ShareButton />
          </div>
        </div>
      </div>
    </section>
  );
}
