// Filename: app/compare/compare-content.tsx
// Version: v0.8.0

'use client';

import { useState, useEffect } from 'react';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { getRouters } from '@/lib/data';
import Link from 'next/link';
import { Wifi, Trash2, ArrowRight } from 'lucide-react';
import type { RouterSpec } from '@/lib/types/router';

export function CompareContent() {
  const { comparisonRouterIds, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();
  const [routers, setRouters] = useState<RouterSpec[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadRouters() {
      try {
        const data = await getRouters();
        setRouters(data);
      } catch (error) {
        console.error('Failed to load routers:', error);
      } finally {
        setLoading(false);
      }
    }
    loadRouters();
  }, []);

  const comparisonRouters = comparisonRouterIds
    .map(id => routers.find(r => r.id === id))
    .filter((r): r is RouterSpec => r !== undefined);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent"></div>
      </div>
    );
  }

  if (comparisonRouters.length === 0) {
    return (
      <div id="compare-empty-state" className="flex min-h-[60vh] flex-col items-center justify-center text-center px-4">
        <div className="mb-6 rounded-full bg-zinc-100 dark:bg-zinc-900 p-6 sm:p-8">
          <Wifi className="h-12 w-12 sm:h-16 sm:w-16 text-zinc-400 dark:text-zinc-600" />
        </div>
        <h2 className="mb-3 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
          {t('compare.noSelection')}
        </h2>
        <p className="mb-6 text-base text-zinc-500 dark:text-zinc-400">
          {t('compare.noSelectionHint')}
        </p>
        <Link
          href="/routers"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-white transition-colors hover:bg-emerald-500"
        >
          {t('compare.browse')}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  const specKeys = [
    { key: 'brand', label: t('spec.brand') },
    { key: 'model', label: t('spec.model') },
    { key: 'priceRange', label: t('spec.priceRange') },
    { key: 'releaseYear', label: t('spec.releaseYear') },
    { key: 'wifiStandard', label: t('spec.wifiStandard') },
    { key: 'wirelessSpeed', label: t('spec.wirelessSpeed') },
    { key: 'cpu', label: t('spec.cpu') },
    { key: 'chipset', label: t('spec.chipset') },
    { key: 'ram', label: t('spec.ram') },
    { key: 'flash', label: t('spec.flash') },
    { key: 'ports', label: t('spec.ports') },
    { key: 'antennas', label: t('spec.antennas') },
    { key: 'protocols', label: t('spec.protocols') },
    { key: 'dimensions', label: t('spec.dimensions') },
    { key: 'weight', label: t('spec.weight') },
    { key: 'features', label: t('spec.features') },
  ];

  const getRouterValue = (router: RouterSpec, key: string) => {
    const value = router[key as keyof RouterSpec];
    if (Array.isArray(value)) return value.join(', ');
    return String(value);
  };

  const allValuesSame = (key: string) => {
    const values = comparisonRouters.map(r => getRouterValue(r, key));
    return values.every(v => v === values[0]);
  };

  return (
    <div id="compare-page" className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">{t('compare.title')}</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {t('compare.selected')} {comparisonRouters.length} {t('compare.maxFour')}
          </p>
        </div>
        <button
          onClick={clearComparison}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          <Trash2 className="h-4 w-4" />
          {t('compare.clearAll')}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800">
              <th className="sticky left-0 z-10 bg-white dark:bg-zinc-900 px-4 py-3 text-left text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                {t('spec.model')}
              </th>
              {comparisonRouters.map((router) => (
                <th key={router.id} className="px-4 py-3 text-center">
                  <div className="space-y-2">
                    <button
                      onClick={() => removeRouter(router.id)}
                      className="float-right text-zinc-400 hover:text-red-500 transition-colors"
                      title={t('card.removeFromCompare')}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <span className="inline-block rounded-full border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      {router.brand}
                    </span>
                    <div className="text-base font-bold text-zinc-900 dark:text-white">
                      {router.model}
                    </div>
                    <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                      {router.wifi_standard}
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {specKeys.map(({ key, label }) => {
              const valuesSame = allValuesSame(key);
              return (
                <tr key={key}>
                  <td className="sticky left-0 z-10 bg-white dark:bg-zinc-900 px-4 py-3 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {label}
                  </td>
                  {comparisonRouters.map((router) => {
                    const value = getRouterValue(router, key);
                    return (
                      <td
                        key={router.id}
                        className={`px-4 py-3 text-sm text-center font-mono ${
                          valuesSame
                            ? 'text-zinc-500 dark:text-zinc-400'
                            : 'text-zinc-900 dark:text-white'
                        }`}
                      >
                        {value}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
