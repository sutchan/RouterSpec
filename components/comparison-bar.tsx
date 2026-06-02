// Filename: components/comparison-bar.tsx
// Version: v0.7.1

'use client';

import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { routers } from '@/lib/data';
import Link from 'next/link';
import { X, ArrowRight, Wifi, ChevronUp, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function ComparisonBar() {
  const { selectedRouters, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  if (selectedRouters.length === 0) return null;

  const selectedData = routers.filter((r) => selectedRouters.includes(r.id));

  return (
    <div id="comparison-bar" className="fixed bottom-0 left-0 right-0 z-50 w-full px-2 pb-2 sm:static sm:z-auto sm:px-0 sm:pb-0">
      {/* Mobile Collapsed View */}
      <div className="sm:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 touch-target"
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {selectedData.slice(0, 3).map((router) => (
                <div
                  key={router.id}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-zinc-100 text-xs font-bold text-zinc-600 dark:border-zinc-900 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {router.brand.charAt(0)}
                </div>
              ))}
              {selectedData.length > 3 && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-xs font-bold text-white dark:border-zinc-900">
                  +{selectedData.length - 3}
                </div>
              )}
            </div>
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              {selectedRouters.length} / 4
            </span>
          </div>
          {isExpanded ? (
            <ChevronDown className="h-5 w-5 text-zinc-400" />
          ) : (
            <ChevronUp className="h-5 w-5 text-zinc-400" />
          )}
        </button>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="mt-2 rounded-xl border border-zinc-200 bg-white p-4 shadow-xl dark:border-zinc-700 dark:bg-zinc-900 animate-slide-down">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                Selected Routers
              </span>
              <button
                onClick={clearComparison}
                className="text-xs text-zinc-500 hover:text-red-500 dark:text-zinc-400 dark:hover:text-red-400"
              >
                {t('comparison.clear')}
              </button>
            </div>

            <div className="space-y-3">
              {selectedData.map((router) => (
                <div key={router.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
                      <Wifi className="h-5 w-5 text-zinc-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-white">{router.model}</p>
                      <p className="text-xs text-zinc-500">{router.brand}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeRouter(router.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50 touch-target"
                    aria-label={`Remove ${router.brand} ${router.model}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <Link
              href="/compare"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-500 touch-target"
            >
              {t('comparison.startCompare')} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Desktop View */}
      <div
        id="comparison-bar-content"
        className="hidden sm:flex items-center justify-between rounded-2xl border border-zinc-200 bg-white/95 p-4 shadow-2xl backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95"
      >
        <div id="selected-routers" className="flex items-center gap-4">
          {selectedData.map((router) => (
            <div key={router.id} id={`comparison-item-${router.id}`} className="relative flex-shrink-0 group">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800">
                <Wifi className="h-6 w-6 text-zinc-400 dark:text-zinc-500" />
              </div>
              <button
                id={`remove-router-${router.id}`}
                onClick={() => removeRouter(router.id)}
                className="absolute -top-2 -right-2 hidden h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow-sm transition-colors hover:bg-red-600 group-hover:flex"
                aria-label={`Remove ${router.brand} ${router.model}`}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          <div id="comparison-count" className="ml-4 text-sm text-zinc-600 dark:text-zinc-400">
            {t('comparison.added')} <span id="selected-count" className="font-bold text-zinc-900 dark:text-white">{selectedRouters.length}</span>/4
          </div>
        </div>

        <div id="comparison-actions" className="ml-4 flex items-center gap-3 border-l border-zinc-200 pl-4 dark:border-zinc-700">
          <button
            id="clear-comparison-btn"
            onClick={clearComparison}
            className="whitespace-nowrap text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            {t('comparison.clear')}
          </button>
          <Link
            id="compare-now-btn"
            href="/compare"
            className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
          >
            {t('comparison.startCompare')} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
