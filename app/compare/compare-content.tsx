// Filename: app/compare/compare-content.tsx
// Version: v0.13.29

'use client';

import { useComparison } from '@/context/comparison-context';
import type { RouterSpec } from '@/lib/types/router';
import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, Trash2, AlertCircle } from 'lucide-react';
import { CompareBreadcrumb } from './compare-breadcrumb';
import { CompareTable } from './compare-table';
import { PopularRouters } from './popular-routers';

// 完整数据由服务端以 props 下发，客户端不 import 全量 JSON
export function CompareContent({ routers }: { routers: RouterSpec[] }) {
  const { selectedRouters, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();

  const comparisonData = routers.filter((r) => selectedRouters.includes(r.id));

  if (comparisonData.length === 0) {
    return (
      <div
        id="compare-empty-state"
        className="page-container flex min-h-[50vh] sm:min-h-[60vh] flex-col items-center justify-center text-center"
      >
        <CompareBreadcrumb id="compare-empty-breadcrumb" className="mb-8 self-start" />
        <div className="mb-6 h-32 w-32 sm:h-36 sm:w-36 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-xl">
          <AlertCircle className="h-14 w-14 sm:h-16 sm:w-16 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
          {t('compare.title')}
        </h1>
        <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">
          {t('compare.noSelection')}
        </h2>
        <p className="mt-1 mb-6 sm:mb-8 text-sm sm:text-base text-zinc-500 dark:text-zinc-400">
          {t('compare.noSelectionHint')}
        </p>
        <Link
          href="/routers"
          className="rounded-full bg-brand-600 px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-medium text-white transition-colors hover:bg-brand-500"
        >
          {t('compare.browse')}
        </Link>
        <PopularRouters />
      </div>
    );
  }

  return (
    <div id="compare-page" className="page-container space-y-6 sm:space-y-8">
      <CompareBreadcrumb id="compare-breadcrumb" className="flex items-center" />

      <div
        id="compare-header"
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/routers"
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 transition-colors hover:border-zinc-400 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
            {t('compare.title')}
          </h1>
        </div>
        <button
          onClick={clearComparison}
          className="flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-red-500 dark:text-red-400 transition-colors hover:bg-red-500/20"
        >
          <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" /> {t('compare.clearAll')}
        </button>
      </div>

      <CompareTable routers={comparisonData} onRemove={removeRouter} />

      <div id="compare-cta" className="text-center pt-4 sm:pt-6">
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">{t('compare.wantMore')}</p>
        <Link
          href="/routers"
          className="inline-flex rounded-full bg-brand-600 px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base font-medium text-white transition-colors hover:bg-brand-500"
        >
          {t('compare.browseMore')}
        </Link>
      </div>
    </div>
  );
}
