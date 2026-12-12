// Filename: components/home/stats-section.tsx
// Version: v0.13.29

'use client';

import { useTranslation } from '@/context/translation-context';
import { StatCard } from '@/components/home/stat-card';

export function StatsSection({
  routerCount,
  brandCount,
  wifi7Count,
  imageCount,
  updatedAt,
}: {
  routerCount: number;
  brandCount: number;
  wifi7Count: number;
  imageCount: number;
  updatedAt: string;
}) {
  const { t, interpolate } = useTranslation();
  return (
    <section id="stats-section" className="bg-white py-10 dark:bg-zinc-950 sm:py-12">
      <div className="page-container">
        <div id="stats-grid" className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 md:grid-cols-4">
          <StatCard value={String(routerCount)} label={t('stats.routers')} />
          <StatCard value={String(brandCount)} label={t('stats.brands')} />
          <StatCard value={String(wifi7Count)} label={t('stats.wifi7')} />
          <StatCard value={String(imageCount)} label={t('stats.images')} />
        </div>
        <p className="mt-5 text-center text-xs tracking-wide text-zinc-500 dark:text-zinc-400">
          {interpolate(t('stats.updated'), { date: updatedAt })}
        </p>
      </div>
    </section>
  );
}
