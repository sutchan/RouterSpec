// Filename: components/comparison-bar.tsx
// Refactored to use shadcn/ui Button — v0.13.14

'use client';

import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { routers } from '@/lib/data';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function ComparisonBar() {
  const { selectedRouters, removeRouter, clearComparison } = useComparison();
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(false);

  if (selectedRouters.length === 0) return null;

  const selectedData = routers.filter((r) => selectedRouters.includes(r.id));

  return (
    <div id="comparison-bar" className="fixed bottom-16 left-0 right-0 z-50 border-t border-zinc-200/60 bg-white/95 backdrop-blur-xl shadow-2xl dark:border-zinc-800/60 dark:bg-zinc-950/95 md:bottom-0">
      <div className="max-w-7xl mx-auto px-4 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 whitespace-nowrap">{t('comparison.added')} <span id="compare-count" className="text-brand-600 dark:text-brand-400">{selectedRouters.length}</span>/4</span>
            <div id="compare-items" className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {selectedData.map((router) => (
                <div key={router.id} className="compare-chip flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                  <span>{router.name}</span>
                  <button onClick={() => removeRouter(router.id)} className="text-zinc-400 hover:text-red-500 transition-colors">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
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
            <Button asChild size="sm" className="rounded-full px-4 shadow-sm shadow-brand-500/20 sm:px-5">
              <Link href="/compare" id="start-compare-btn">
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
