// Filename: app/components/router-grid.tsx
// Version: v0.13.24

'use client';

import type { RouterSummary } from '@/lib/types/router-summary';
import { RouterCard } from '@/components/router-card';
import { Search } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

interface RouterGridProps {
  routers: RouterSummary[];
  onQuickView: (router: RouterSummary) => void;
  onClearFilters: () => void;
}

export function RouterGrid({ routers, onQuickView, onClearFilters }: RouterGridProps) {
  const { t } = useTranslation();

  if (routers.length === 0) {
    return (
      <div
        id="no-results-container"
        className="flex h-48 sm:h-64 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/20 text-center px-4"
        role="status"
        aria-live="polite"
      >
        <Search className="mb-3 sm:mb-4 h-6 w-6 sm:h-8 sm:w-8 text-zinc-600" />
        <h3
          id="no-results-heading"
          className="text-sm sm:text-base md:text-lg font-medium text-zinc-400"
        >
          {t('list.noResults')}
        </h3>
        <p id="no-results-hint" className="text-xs sm:text-sm text-zinc-600">
          {t('list.noResultsHint')}
        </p>
        <button
          id="clear-all-btn"
          onClick={onClearFilters}
          className="mt-3 sm:mt-4 text-xs sm:text-sm text-brand-500 hover:underline"
        >
          {t('list.clearAll')}
        </button>
      </div>
    );
  }

  return (
    <div
      id="router-grid"
      className="router-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="list"
      aria-label="Router list"
    >
      {routers.map((router) => (
        <div key={router.id} role="listitem">
          <RouterCard router={router} onQuickView={onQuickView} />
        </div>
      ))}
    </div>
  );
}
