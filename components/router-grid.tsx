// Filename: components/router-grid.tsx
// Version: v0.8.0

'use client';

import { useTranslation } from '@/context/translation-context';
import type { RouterSpec } from '@/lib/types/router';
import { RouterCard } from './router-card';
import { QuickViewModal } from './quick-view-modal';
import { useState } from 'react';
import { Wifi } from 'lucide-react';

interface RouterGridProps {
  routers: RouterSpec[];
}

export function RouterGrid({ routers }: RouterGridProps) {
  const { t } = useTranslation();
  const [selectedRouter, setSelectedRouter] = useState<RouterSpec | null>(null);

  if (routers.length === 0) {
    return (
      <div id="empty-state" className="flex flex-col items-center justify-center py-16 text-center" role="status">
        <div className="mb-4 rounded-full bg-zinc-100 dark:bg-zinc-900 p-6">
          <Wifi className="h-12 w-12 text-zinc-400 dark:text-zinc-600" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">{t('list.noResults')}</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{t('list.noResultsHint')}</p>
      </div>
    );
  }

  return (
    <>
      <div id="router-grid" className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {routers.map((router) => (
          <RouterCard
            key={router.id}
            router={router}
            onQuickView={setSelectedRouter}
          />
        ))}
      </div>

      {selectedRouter && (
        <QuickViewModal
          router={selectedRouter}
          onClose={() => setSelectedRouter(null)}
        />
      )}
    </>
  );
}