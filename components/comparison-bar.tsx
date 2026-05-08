// Filename: components/comparison-bar.tsx
// Version: v0.6.0

'use client';

import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { routers } from '@/lib/data';
import Link from 'next/link';
import { X, ArrowRight, Wifi } from 'lucide-react';

export function ComparisonBar() {
  const { selectedRouters, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();

  if (selectedRouters.length === 0) return null;

  const selectedData = routers.filter((r) => selectedRouters.includes(r.id));

  return (
    <div className="fixed bottom-6 left-1/2 z-40 w-full max-w-3xl -translate-x-1/2 px-4">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-700 bg-zinc-900/90 p-4 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-4 overflow-x-auto">
          {selectedData.map((router) => (
            <div key={router.id} className="relative flex-shrink-0 group">
              <div className="h-12 w-12 overflow-hidden rounded-lg border border-zinc-700 bg-zinc-800 flex items-center justify-center">
                <Wifi className="h-6 w-6 text-zinc-500" />
              </div>
              <button
                onClick={() => removeRouter(router.id)}
                className="absolute -top-2 -right-2 hidden h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow-sm group-hover:flex"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          <div className="text-sm text-zinc-400">
            {t('comparison.added')} <span className="text-white font-bold">{selectedRouters.length}</span>/4
          </div>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-zinc-700 ml-4">
          <button
            onClick={clearComparison}
            className="text-xs text-zinc-500 hover:text-white transition-colors"
          >
            {t('comparison.clear')}
          </button>
          <Link
            href="/compare"
            className="flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-emerald-500"
          >
            {t('comparison.startCompare')} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
