// Filename: app/page.tsx
// Version: v0.8.0

'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useTranslation } from '@/context/translation-context';
import { getRouters } from '@/lib/data';
import { RouterCard } from '@/components/router-card';
import { ShareButton } from '@/components/share-button';
import { Cpu, Wifi, BarChart2, ArrowRight, Zap } from 'lucide-react';
import type { RouterSpec } from '@/lib/types/router';

export default function HomePage() {
  const { t } = useTranslation();
  const [featuredRouters, setFeaturedRouters] = useState<RouterSpec[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeaturedRouters() {
      try {
        const routers = await getRouters();
        const featured = routers
          .filter(r => r.release_year >= 2024)
          .slice(0, 6);
        setFeaturedRouters(featured);
      } catch (error) {
        console.error('Failed to load featured routers:', error);
      } finally {
        setLoading(false);
      }
    }
    loadFeaturedRouters();
  }, []);

  return (
    <div id="home-page" className="space-y-12 sm:space-y-16">
      <section id="hero-section" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 p-6 sm:p-8 lg:p-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-white blur-3xl" />
          <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-cyan-300 blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-3xl">
          <h1 id="hero-title" className="mb-4 sm:mb-6 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {t('hero.title')}
          </h1>
          <p id="hero-subtitle" className="mb-6 sm:mb-8 text-base sm:text-lg text-emerald-100">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/routers"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-emerald-600 transition-colors hover:bg-emerald-50"
            >
              {t('hero.browse')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 bg-transparent px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-white transition-colors hover:bg-white/10"
            >
              {t('hero.startCompare')}
            </Link>
          </div>
        </div>
      </section>

      <section id="features-section" className="grid gap-6 sm:gap-8 md:grid-cols-3">
        <div id="feature-hardware" className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 transition-colors hover:border-emerald-500/50">
          <div className="mb-4 sm:mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 dark:bg-emerald-500/10">
            <Cpu className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">{t('feature.hardware.title')}</h3>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400">{t('feature.hardware.desc')}</p>
        </div>

        <div id="feature-wireless" className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 transition-colors hover:border-blue-500/50">
          <div className="mb-4 sm:mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-500/10">
            <Wifi className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">{t('feature.wireless.title')}</h3>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400">{t('feature.wireless.desc')}</p>
        </div>

        <div id="feature-compare" className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 transition-colors hover:border-purple-500/50">
          <div className="mb-4 sm:mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 dark:bg-purple-500/10">
            <BarChart2 className="h-6 w-6 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">{t('feature.compare.title')}</h3>
          <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400">{t('feature.compare.desc')}</p>
        </div>
      </section>

      <section id="featured-section" className="space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 id="featured-title" className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">{t('featured.title')}</h2>
            <p className="mt-1 text-sm sm:text-base text-zinc-500 dark:text-zinc-400">{t('featured.subtitle')}</p>
          </div>
          <Link
            href="/routers"
            className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-emerald-600 dark:text-emerald-500 transition-colors hover:underline"
          >
            {t('featured.viewAll')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800"></div>
            ))}
          </div>
        ) : (
          <div id="featured-grid" className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredRouters.map((router) => (
              <RouterCard key={router.id} router={router} />
            ))}
          </div>
        )}
      </section>

      <section id="cta-section" className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-r from-zinc-50 to-emerald-50 dark:from-zinc-900 dark:to-emerald-900/20 p-6 sm:p-8 lg:p-12">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="inline-flex mb-4 h-10 w-10 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/20">
              <Zap className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="mb-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
              {t('hero.title')}
            </h2>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400">
              {t('hero.subtitle')}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/routers"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-white transition-colors hover:bg-emerald-500"
            >
              {t('hero.browse')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <ShareButton />
          </div>
        </div>
      </section>
    </div>
  );
}
