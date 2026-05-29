// Filename: components/comparison-bar.tsx
// Version: v0.8.0

'use client';

import { useState, useEffect } from 'react';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { getRouters } from '@/lib/data';
import Link from 'next/link';
import { X, ArrowRight, Wifi } from 'lucide-react';
import type { RouterSpec } from '@/lib/types/router';

export function ComparisonBar() {
  const { selectedRouters, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();
  const [routers, setRouters] = useState<RouterSpec[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadRouters() {
      try {
        const data = await getRouters();
        setRouters(data);
      } catch (error) {
        console.error('Failed to load routers for comparison bar:', error);
      } finally {
        setLoaded(true);
      }
    }
    loadRouters();
  }, []);

  if (selectedRouters.length === 0 || !loaded) return null;

  const selectedData = routers.filter((r) => selectedRouters.includes(r.id));

  return (
    <div id="comparison-bar" className="fixed bottom-4 left-1/2 z-40 w-full max-w-3xl -translate-x-1/2 px-4 pb-4 sm:bottom-6 sm:pb-0">
      <div id="comparison-bar-content" className="flex items-center justify-between rounded-xl sm:rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 p-3 sm:p-4 shadow-2xl backdrop-blur-md">
        <div id="selected-routers" className="flex items-center gap-3 sm:gap-4 overflow-x-auto">
          {selectedData.map((router) => (
            <div key={router.id} id={`comparison-item-${router.id}`} className="relative flex-shrink-0 group">
              <div className="h-10 w-10 sm:h-12 sm:w-12 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                <Wifi className="h-5 w-5 sm:h-6 sm:w-6 text-zinc-400 dark:text-zinc-500" />
              </div>
              <button
                id={`remove-router-${router.id}`}
                onClick={() => removeRouter(router.id)}
                className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 hidden h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-red-500 text-white shadow-sm group-hover:flex"
                aria-label={`Remove ${router.brand} ${router.model}`}
              >
                <X className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              </button>
            </div>
          ))}
          <div id="comparison-count" className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
            {t('comparison.added')} <span id="selected-count" className="font-bold text-zinc-900 dark:text-white">{selectedRouters.length}</span>/4
          </div>
        </div>

        <div id="comparison-actions" className="flex items-center gap-2 sm:gap-3 pl-3 sm:pl-4 border-l border-zinc-200 dark:border-zinc-700 ml-2 sm:ml-4">
          <button
            id="clear-comparison-btn"
            onClick={clearComparison}
            className="text-xs text-zinc-500 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors whitespace-nowrap"
          >
            {t('comparison.clear')}
          </button>
          <Link
            id="compare-now-btn"
            href="/compare"
            className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-emerald-600 px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
          >
            {t('comparison.startCompare')} <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
