// Filename: app/compare/popular-routers.tsx
// Version: v0.13.55

'use client';

import Link from 'next/link';
import { routerSummaries } from '@/lib/summaries';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { ArrowRight, Plus, Wifi } from 'lucide-react';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';

// 空状态下的热门路由器推荐：卡片可进详情，独立按钮加入对比
export function PopularRouters() {
  const { addRouter } = useComparison();
  const { t, locale } = useTranslation();

  return (
    <div id="popular-routers" className="mt-8 w-full">
      <p className="mb-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        {t('compare.popularRouters')}
      </p>
      <div
        id="popular-routers-grid"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {routerSummaries.slice(0, 6).map((router) => {
          const displayName = getRouterDisplayName(router, locale);
          const descriptor = getRouterDescriptor(router, locale);

          return (
            <div
              key={router.id}
              className="group flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3 transition-all hover:border-brand-500/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/30"
            >
              <Link
                href={`/routers/${router.id}`}
                className="flex min-w-0 flex-1 items-center gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  <Wifi className="h-5 w-5 text-zinc-400" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug text-zinc-900 group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
                    {router.model}
                  </p>
                  {descriptor && (
                    <p className="mt-0.5 truncate text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {descriptor}
                    </p>
                  )}
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {locale === 'en' ? router.brand : router.brand_zh}
                    <ArrowRight
                      className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </p>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => addRouter(router.id)}
                aria-label={`将 ${displayName} 加入对比`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-brand-500 hover:text-brand-600 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-brand-500 dark:hover:text-brand-400"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
