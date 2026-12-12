// Filename: app/components/comparison-bar.tsx
// Version: v0.13.55

'use client';

import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { routerSummaries } from '@/lib/summaries';
import { buildCompareHref } from '@/lib/compare-link';
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ComparisonBar() {
  const { selectedRouters, removeRouter, clearComparison } = useComparison();
  const { t, locale } = useTranslation();

  if (selectedRouters.length === 0) return null;

  const selectedData = routerSummaries.filter((r) => selectedRouters.includes(r.id));
  // 同时把已选 ID 带进 URL：即使 LocalStorage 写入失败，对比页也不会落空
  const compareHref = buildCompareHref(selectedRouters);

  return (
    <div
      id="comparison-bar"
      className="fixed bottom-16 left-0 right-0 z-50 border-t border-zinc-200/60 bg-white/95 backdrop-blur-xl shadow-2xl dark:border-zinc-800/60 dark:bg-zinc-950/95 md:bottom-0"
    >
      <div className="page-container py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
              {t('comparison.added')}{' '}
              <span id="compare-count" className="text-brand-600 dark:text-brand-400">
                {selectedRouters.length}
              </span>
              /{MAX_COMPARE_COUNT}
            </span>
            <div
              id="compare-items"
              className="flex items-center gap-2 overflow-x-auto scrollbar-hide"
            >
              {selectedData.map((router) => {
                const displayName = getRouterDisplayName(router, locale);
                const descriptor = getRouterDescriptor(router, locale);

                return (
                  <div
                    key={router.id}
                    className="compare-chip flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap"
                  >
                    <span title={descriptor ? `${displayName}，${descriptor}` : displayName}>
                      {displayName}
                    </span>
                    <button
                      onClick={() => removeRouter(router.id)}
                      className="text-zinc-400 hover:text-red-500 transition-colors"
                      aria-label={`${t('card.removeFromCompare')}: ${displayName}`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearComparison}
              className="rounded-full px-3 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 sm:px-4"
            >
              {t('comparison.clear')}
            </Button>
            <Button
              asChild
              size="sm"
              className="rounded-full px-4 shadow-sm shadow-brand-500/20 sm:px-5"
            >
              <Link href={compareHref} id="start-compare-btn">
                {t('comparison.startCompare')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
