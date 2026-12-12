// Filename: app/components/home/scenarios-section.tsx
// Version: v0.13.53

'use client';

import Link from 'next/link';
import { ArrowRight, Network, Wallet, Zap, Waypoints } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

interface ScenarioCounts {
  wifi7: number;
  multigig: number;
  mesh: number;
  value: number;
}

const SCENARIOS = [
  {
    key: 'wifi7',
    href: '/routers?wifi=WiFi+7',
    icon: Zap,
    iconClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  },
  {
    key: 'multigig',
    href: '/routers?q=2.5G',
    icon: Network,
    iconClass: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  },
  {
    key: 'mesh',
    href: '/routers?q=Mesh',
    icon: Waypoints,
    iconClass: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  },
  {
    key: 'value',
    href: '/routers?wifi=WiFi+6',
    icon: Wallet,
    iconClass: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  },
] as const;

export function ScenariosSection({ counts }: { counts: ScenarioCounts }) {
  const { t, interpolate } = useTranslation();

  return (
    <section id="scenarios-section" className="bg-zinc-50 py-12 dark:bg-zinc-950/50 sm:py-16">
      <div className="page-container">
        <div className="mb-10 max-w-3xl">
          <div className="mb-2 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              {t('scenarios.label')}
            </span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
            {t('scenarios.title')}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            {t('scenarios.subtitle')}
          </p>
        </div>

        <div id="scenarios-grid" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SCENARIOS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.key}
                href={item.href}
                className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-700"
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconClass}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold tracking-tight text-zinc-900 dark:text-white">
                  {t(`scenarios.${item.key}.title`)}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {t(`scenarios.${item.key}.desc`)}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300">
                  {interpolate(t(`scenarios.${item.key}.cta`), { count: counts[item.key] })}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
