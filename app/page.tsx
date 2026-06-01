// Filename: app/page.tsx
// Version: v0.7.1

'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { routers } from '@/lib/data';
import { RouterCard } from '@/components/router-card';
import { ShareButton } from '@/components/share-button';
import { Search, ArrowRight, Cpu, Wifi, Zap } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

export default function Home() {
  const { t } = useTranslation();
  const featuredRouters = routers.slice(0, 4);

  return (
    <div id="home-page" className="space-y-12 sm:space-y-16 pb-12 sm:pb-16">
      <section id="hero-section" className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-black/10 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-emerald-950/20 px-4 py-16 text-center shadow-2xl sm:px-8 sm:py-20 lg:py-28 xl:py-36">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 dark:opacity-20"></div>
        <div className="absolute -top-16 -left-16 sm:-top-24 sm:-left-24 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-emerald-500/20 blur-3xl"></div>
        <div className="absolute -bottom-16 -right-16 sm:-bottom-24 sm:-right-24 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-blue-500/10 blur-3xl"></div>

        <div className="relative z-10 mx-auto max-w-3xl space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <Zap className="h-4 w-4" />
            支持 103 款路由器，涵盖 15 个品牌
          </div>
          <h1 className="bg-gradient-to-br from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-300 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl md:text-5xl lg:text-7xl">
            {t('hero.title')}
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-zinc-600 dark:text-zinc-400 sm:text-base md:text-lg">
            {t('hero.subtitle')}
          </p>

          <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/routers"
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/25 sm:px-8 sm:py-3.5 sm:text-base"
            >
              <Search className="h-4 w-4 sm:h-5 sm:w-5" />
              {t('hero.browse')}
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
            <Link
              href="/compare"
              className="flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-800/50 px-5 py-2.5 text-sm font-bold text-zinc-900 dark:text-white backdrop-blur-sm transition-all hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-emerald-600 dark:hover:text-emerald-400 sm:px-8 sm:py-3.5 sm:text-base"
            >
              {t('hero.startCompare')}
            </Link>
          </div>
          <div className="mx-auto flex justify-center">
            <ShareButton />
          </div>
        </div>
      </section>

      <section id="stats-section" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard value="103" label="款路由器" />
        <StatCard value="15" label="个品牌" />
        <StatCard value="50+" label="项参数" />
        <StatCard value="24/7" label="在线查询" />
      </section>

      <section id="features-section" className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          icon={<Cpu className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-600 dark:text-emerald-400" />}
          title={t('feature.hardware.title')}
          description={t('feature.hardware.desc')}
        />
        <FeatureCard
          icon={<Wifi className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />}
          title={t('feature.wireless.title')}
          description={t('feature.wireless.desc')}
        />
        <FeatureCard
          icon={<Zap className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-600 dark:text-yellow-400" />}
          title={t('feature.compare.title')}
          description={t('feature.compare.desc')}
        />
      </section>

      <section id="featured-routers-section" className="space-y-6 sm:space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white sm:text-2xl md:text-3xl">{t('featured.title')}</h2>
            <p className="mt-1 sm:mt-2 text-sm sm:text-base text-zinc-500 dark:text-zinc-400">{t('featured.subtitle')}</p>
          </div>
          <Link
            href="/routers"
            className="group flex items-center gap-1 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400"
          >
            {t('featured.viewAll')} <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredRouters.map((router) => (
            <RouterCard key={router.id} router={router} />
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl sm:rounded-2xl border border-black/10 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 p-4 sm:p-6 text-center transition-all hover:border-emerald-500/50 dark:hover:border-emerald-500/50 hover:shadow-lg">
      <div className="bg-gradient-to-br from-emerald-600 to-emerald-500 bg-clip-text text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent mb-2">
        {value}
      </div>
      <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="rounded-xl sm:rounded-2xl border border-black/10 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 p-4 sm:p-6 transition-colors hover:border-emerald-500/50 dark:hover:border-emerald-500/50 dark:hover:bg-zinc-900 hover:bg-zinc-50">
      <div className="mb-3 sm:mb-4 inline-flex rounded-lg sm:rounded-xl bg-zinc-100 dark:bg-zinc-950 p-2 sm:p-3 shadow-inner">
        {icon}
      </div>
      <h3 className="mb-1 sm:mb-2 text-base sm:text-lg md:text-xl font-bold text-zinc-900 dark:text-white">{title}</h3>
      <p className="text-xs sm:text-sm md:text-base text-zinc-500 dark:text-zinc-400">{description}</p>
    </div>
  );
}
