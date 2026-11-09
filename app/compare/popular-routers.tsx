// Filename: app/compare/popular-routers.tsx
// Version: v0.13.24

'use client';

import { routerSummaries } from '@/lib/summaries';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { Wifi } from 'lucide-react';

// 空状态下的热门路由器推荐，便于用户快速加入对比
export function PopularRouters() {
  const { addRouter } = useComparison();
  const { t } = useTranslation();

  return (
    <div id="popular-routers" className="mt-8 w-full max-w-2xl">
      <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-3">
        {t('compare.popularRouters')}
      </p>
      <div id="popular-routers-grid" className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {routerSummaries.slice(0, 6).map((router) => (
          <button
            key={router.id}
            onClick={() => addRouter(router.id)}
            className="group flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 p-3 text-left transition-all hover:border-brand-500/50 hover:shadow-md"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
              <Wifi className="h-5 w-5 text-zinc-400" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-zinc-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400">
                {router.name}
              </p>
              <p className="truncate text-xs text-zinc-500">{router.brand_zh}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
