// Filename: components/router-grid.tsx
// Version: v0.7.1

'use client';

import type { RouterSpec } from '@/lib/types/router';
import { RouterCard } from '@/components/router-card';
import { Search } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

interface RouterGridProps {
  routers: RouterSpec[];
  onQuickView: (router: RouterSpec) => void;
  onClearFilters: () => void;
}

export function RouterGrid({ routers, onQuickView, onClearFilters }: RouterGridProps) {
  const { t } = useTranslation();

  if (routers.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/20 text-center">
        <Search className="mb-4 h-8 w-8 text-zinc-600" />
        <h3 className="text-lg font-medium text-zinc-400">{t('list.noResults')}</h3>
        <p className="text-sm text-zinc-600">{t('list.noResultsHint')}</p>
        <button
          onClick={onClearFilters}
          className="mt-4 text-sm text-emerald-500 hover:underline"
        >
          {t('list.clearAll')}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {routers.map((router) => (
        <RouterCard
          key={router.id}
          router={router}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
}
