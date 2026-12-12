// Filename: app/components/home/compare-teaser.tsx
// Version: v0.13.53

'use client';

import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { buildCompareHref } from '@/lib/compare-link';
import type { RouterSpec } from '@/lib/types/router';

export function CompareTeaser({ pair }: { pair: [RouterSpec, RouterSpec] }) {
  const { t } = useTranslation();
  const [left, right] = pair;
  const rows = [
    { key: 'cpu', label: t('spec.cpu'), left: left.cpu, right: right.cpu },
    {
      key: 'wireless',
      label: t('spec.wirelessSpeed'),
      left: left.wireless_speed,
      right: right.wireless_speed,
    },
    { key: 'ports', label: t('spec.ports'), left: left.ports, right: right.ports },
    {
      key: 'price',
      label: t('spec.priceRange'),
      left: left.price_range,
      right: right.price_range,
    },
  ];

  return (
    <section id="compare-teaser-section" className="bg-white py-12 dark:bg-zinc-950 sm:py-16">
      <div className="page-container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                {t('compareTeaser.label')}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {t('compareTeaser.title')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {t('compareTeaser.subtitle')}
            </p>
            <Link
              href={buildCompareHref([left.id, right.id])}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              <Scale className="h-4 w-4" />
              {t('compareTeaser.cta')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              {t('compareTeaser.hint')}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="grid grid-cols-[5.5rem_1fr_1fr] border-b border-zinc-200 bg-zinc-50 text-sm dark:border-zinc-800 dark:bg-zinc-950/60 sm:grid-cols-[7rem_1fr_1fr]">
              <div className="px-3 py-4 sm:px-4" />
              <div className="border-l border-zinc-200 px-3 py-4 dark:border-zinc-800 sm:px-4">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {left.brand}
                </div>
                <div className="mt-0.5 font-bold text-zinc-900 dark:text-white">{left.model}</div>
              </div>
              <div className="border-l border-zinc-200 px-3 py-4 dark:border-zinc-800 sm:px-4">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {right.brand}
                </div>
                <div className="mt-0.5 font-bold text-zinc-900 dark:text-white">{right.model}</div>
              </div>
            </div>

            {rows.map((row) => (
              <div
                key={row.key}
                className="grid grid-cols-[5.5rem_1fr_1fr] border-b border-zinc-100 text-sm last:border-b-0 dark:border-zinc-800/70 sm:grid-cols-[7rem_1fr_1fr]"
              >
                <div className="px-3 py-3.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:px-4">
                  {row.label}
                </div>
                <div className="border-l border-zinc-100 px-3 py-3.5 text-zinc-800 dark:border-zinc-800/70 dark:text-zinc-200 sm:px-4">
                  {row.left}
                </div>
                <div className="border-l border-zinc-100 px-3 py-3.5 text-zinc-800 dark:border-zinc-800/70 dark:text-zinc-200 sm:px-4">
                  {row.right}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
