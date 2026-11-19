// Filename: components/home/stats-section.tsx
// Version: v0.13.24

'use client';

import { useTranslation } from '@/context/translation-context';
import { StatCard } from '@/components/home/stat-card';

export function StatsSection({
  routerCount,
  brandCount,
  specCount,
}: {
  routerCount: number;
  brandCount: number;
  specCount: number;
}) {
  const { t, interpolate } = useTranslation();
  return (
    <section id="stats-section" className="bg-white py-12 dark:bg-zinc-950 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div id="stats-grid" className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 md:grid-cols-4">
          <StatCard
            value={String(routerCount)}
            label={interpolate(t('stats.routers'), { count: routerCount })}
          />
          <StatCard value={String(brandCount)} label={t('stats.brands')} />
          <StatCard value={String(specCount)} label={t('stats.params')} />
          <StatCard value="24/7" label={t('stats.online')} />
        </div>
      </div>
    </section>
  );
}
