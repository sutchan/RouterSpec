// Filename: components/router-card.tsx
// Version: v0.7.1

'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { MouseEvent } from 'react';
import type { RouterSpec } from '@/lib/types/router';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { Plus, Check, ArrowRight, Eye } from 'lucide-react';
import { getRouterImage } from '@/lib/router-images';

interface RouterCardProps {
  router: RouterSpec;
  onQuickView?: (router: RouterSpec) => void;
}

export function RouterCard({ router, onQuickView }: RouterCardProps) {
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const { t } = useTranslation();
  const isSelected = isInComparison(router.id);

  const toggleCompare = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSelected) {
      removeRouter(router.id);
    } else {
      addRouter(router.id);
    }
  };

  const handleQuickView = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(router);
  };

  return (
    <Link href={`/routers/${router.id}`} className="group relative block h-full">
      <div className="h-full overflow-hidden rounded-xl border border-black/10 bg-white dark:border-zinc-800 dark:bg-zinc-900/50 transition-all duration-300 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 dark:hover:bg-zinc-900 hover:bg-zinc-50 hover:shadow-lg hover:shadow-emerald-500/10 dark:hover:shadow-emerald-500/10">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
          <Image
            src={getRouterImage(router.id, router.brand, router.model)}
            alt={`${router.brand} ${router.model}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              onClick={toggleCompare}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                isSelected
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                  : 'bg-white/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 backdrop-blur-sm hover:bg-white hover:text-black dark:hover:bg-white dark:hover:text-black'
              }`}
              title={isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}
            >
              {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </button>

            {onQuickView && (
              <button
                onClick={handleQuickView}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 backdrop-blur-sm transition-all hover:bg-blue-500 hover:text-white"
                title={t('card.quickView')}
              >
                <Eye className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="p-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              {router.brand}
            </span>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">{router.wifi_standard}</span>
          </div>

          <h3 className="mb-2 text-lg font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
            {router.model}
          </h3>

          <div className="mb-4 space-y-1 text-sm text-zinc-500 dark:text-zinc-400">
            <div className="flex justify-between">
              <span>CPU</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.cpu.split('(')[0]}</span>
            </div>
            <div className="flex justify-between">
              <span>RAM</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.ram}</span>
            </div>
          </div>

          <div className="flex items-center text-sm font-medium text-emerald-600 dark:text-emerald-500 opacity-0 transition-opacity group-hover:opacity-100">
            {t('card.viewDetails')} <ArrowRight className="ml-1 h-4 w-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}

