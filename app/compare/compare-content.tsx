// Filename: app/compare/compare-content.tsx
// Version: v0.7.1

'use client';

import { useComparison } from '@/context/comparison-context';
import { routers } from '@/lib/data';
import type { RouterSpec } from '@/lib/types/router';
import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, Trash2, AlertCircle, X, Wifi } from 'lucide-react';

export function CompareContent() {
  const { selectedRouters, addRouter, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();
  
  const comparisonData = routers.filter((r) => selectedRouters.includes(r.id));

  if (comparisonData.length === 0) {
    return (
      <div id="compare-empty-state" className="flex min-h-[50vh] sm:min-h-[60vh] flex-col items-center justify-center text-center px-4">
        <nav id="compare-breadcrumb" aria-label="Breadcrumb" className="mb-8 self-start">
          <ol className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            <li><Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">{t('nav.home')}</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-600 dark:text-zinc-300" aria-current="page">{t('compare.title')}</li>
          </ol>
        </nav>
        <div className="mb-6 h-32 w-32 sm:h-36 sm:w-36 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-xl">
          <AlertCircle className="h-14 w-14 sm:h-16 sm:w-16 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">{t('compare.noSelection')}</h3>
        <p className="mb-6 sm:mb-8 text-sm sm:text-base text-zinc-500 dark:text-zinc-400">{t('compare.noSelectionHint')}</p>
        <Link
          href="/routers"
          className="rounded-full bg-emerald-600 px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-medium text-white transition-hover hover:bg-emerald-500"
        >
          {t('compare.browse')}
        </Link>
        <div className="mt-8 w-full max-w-2xl">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">{t('compare.popularRouters')}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {routers.slice(0, 6).map((router) => (
              <button
                key={router.id}
                onClick={() => addRouter(router.id)}
                className="group flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 p-3 text-left transition-all hover:border-emerald-500/50 hover:shadow-md"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  <Wifi className="h-5 w-5 text-zinc-400" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">{router.model}</p>
                  <p className="truncate text-xs text-zinc-500">{router.brand}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="compare-page" className="space-y-6 sm:space-y-8">
      <nav id="compare-breadcrumb" aria-label="Breadcrumb" className="flex items-center text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
        <ol className="flex items-center gap-1.5 sm:gap-2">
          <li><Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">{t('nav.home')}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-zinc-600 dark:text-zinc-300" aria-current="page">{t('compare.title')}</li>
        </ol>
      </nav>

      <div id="compare-header" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/routers"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 transition-colors hover:border-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">{t('compare.title')}</h1>
        </div>
        <button
          onClick={clearComparison}
          className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-red-500 dark:text-red-400 transition-colors hover:bg-red-500/20"
        >
          <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" /> {t('compare.clearAll')}
        </button>
      </div>

      <div id="compare-table-container" className="overflow-x-auto pb-4 sm:pb-6">
        <table className="w-full min-w-[700px] sm:min-w-[800px] border-collapse text-left">
          <thead>
            <tr>
              <th className="w-36 sm:w-48 bg-zinc-100 dark:bg-zinc-950 p-3 sm:p-4"></th>
              {comparisonData.map((router) => (
                <th key={router.id} className="min-w-[180px] sm:min-w-[240px] p-3 sm:p-4 align-top">
                  <div className="relative space-y-2 sm:space-y-3">
                    <button
                      onClick={() => removeRouter(router.id)}
                      className="absolute -right-1 -top-1 sm:-right-2 sm:-top-2 rounded-full bg-zinc-200 dark:bg-zinc-800 p-1 text-zinc-500 dark:text-zinc-400 hover:bg-red-500 hover:text-white"
                    >
                      <X className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </button>
                    <div className="aspect-[4/3] overflow-hidden rounded-lg sm:rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center">
                      <Wifi className="h-8 w-8 sm:h-10 sm:w-12 text-zinc-300 dark:text-zinc-700" />
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-zinc-500 dark:text-zinc-500">{router.brand}</div>
                      <Link href={`/routers/${router.id}`} className="font-bold text-zinc-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 text-sm sm:text-base">
                        {router.model}
                      </Link>
                      <div className="mt-1 text-xs sm:text-sm text-emerald-600 dark:text-emerald-500">{router.price_range}</div>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-zinc-200 dark:border-zinc-800">
            <CompareRow label={t('spec.wifiStandard')} data={comparisonData} field="wifi_standard" highlight index={0} />
            <CompareRow label={t('spec.wirelessSpeed')} data={comparisonData} field="wireless_speed" index={1} />
            <CompareRow label={t('spec.cpu')} data={comparisonData} field="cpu" index={2} />
            <CompareRow label={t('spec.ram')} data={comparisonData} field="ram" index={3} />
            <CompareRow label={t('spec.flash')} data={comparisonData} field="flash" index={4} />
            <CompareRow label={t('spec.chipset')} data={comparisonData} field="chipset" index={5} />
            <CompareRow label={t('spec.ports')} data={comparisonData} field="ports" index={6} />
            <CompareRow label={t('spec.antennas')} data={comparisonData} field="antennas" index={7} />
            <CompareRow label={t('spec.dimensions')} data={comparisonData} field="dimensions" index={8} />
            <CompareRow label={t('spec.weight')} data={comparisonData} field="weight" index={9} />
            <CompareRow label={t('spec.releaseYear')} data={comparisonData} field="release_date" index={10} />
            <tr>
              <th className="bg-zinc-100/50 dark:bg-zinc-900/30 p-3 sm:p-4 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">{t('spec.protocols')}</th>
              {comparisonData.map((router) => (
                <td key={router.id} className="p-3 sm:p-4 align-top">
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {router.protocols.map((p: string) => (
                      <span key={p} className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-600 dark:text-zinc-300">
                        {p}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
            <tr>
              <th className="bg-zinc-100/50 dark:bg-zinc-900/30 p-3 sm:p-4 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">{t('spec.features')}</th>
              {comparisonData.map((router) => (
                <td key={router.id} className="p-3 sm:p-4 align-top">
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {router.features.map((f) => (
                      <span key={f} className="rounded bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-600 dark:text-zinc-300">
                        {f}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div id="compare-cta" className="text-center pt-4 sm:pt-6">
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">{t('compare.wantMore')}</p>
        <Link
          href="/routers"
          className="inline-flex rounded-full bg-emerald-600 px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base font-medium text-white transition-colors hover:bg-emerald-500"
        >
          {t('compare.browseMore')}
        </Link>
      </div>
    </div>
  );
}

function CompareRow({
  label,
  data,
  field,
  highlight = false,
  index = 0,
}: {
  label: string;
  data: RouterSpec[];
  field: keyof RouterSpec;
  highlight?: boolean;
  index?: number;
}) {
  const isEven = index % 2 === 0;
  return (
    <tr className={`hover:bg-zinc-50 dark:hover:bg-zinc-900/30 ${isEven ? 'bg-zinc-50/50 dark:bg-zinc-900/20' : ''}`}>
      <th className="bg-zinc-100/50 dark:bg-zinc-900/30 p-3 sm:p-4 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">{label}</th>
      {data.map((router) => (
        <td
          key={router.id}
          className={`p-3 sm:p-4 text-xs sm:text-sm font-mono ${highlight ? 'font-bold text-emerald-600 dark:text-emerald-400' : 'text-zinc-700 dark:text-zinc-200'}`}
        >
          {String(router[field])}
        </td>
      ))}
    </tr>
  );
}
