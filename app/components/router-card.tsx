// Filename: components/router-card.tsx
// Version: v0.11.0

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCallback, type MouseEvent } from 'react';
import type { RouterSpec } from '@/lib/types/router';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { useToast } from '@/context/toast-context';
import { Plus, Check, ArrowRight, Eye, Cpu, MemoryStick } from 'lucide-react';
import { getRouterImage } from '@/lib/router-images';

interface RouterCardProps {
  router: RouterSpec;
  onQuickView?: (router: RouterSpec) => void;
}

const BRAND_GRADIENTS: Record<string, string> = {
  'ASUS': 'from-blue-50 to-indigo-100 dark:from-zinc-800 dark:to-zinc-700',
  'TP-Link': 'from-brand-50 to-emerald-100 dark:from-zinc-800 dark:to-zinc-700',
  '小米': 'from-orange-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-700',
  '华为': 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
  'Netgear': 'from-slate-50 to-gray-100 dark:from-zinc-800 dark:to-zinc-700',
  'Linksys': 'from-cyan-50 to-teal-100 dark:from-zinc-800 dark:to-zinc-700',
  'Xiaomi': 'from-orange-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-700',
  'Huawei': 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
};

const DEFAULT_GRADIENT = 'from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700';

const BRAND_COLORS: Record<string, { text: string; bg: string; darkBg: string }> = {
  'ASUS': { text: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100', darkBg: 'dark:bg-blue-900/30' },
  'TP-Link': { text: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-100', darkBg: 'dark:bg-brand-900/30' },
  '小米': { text: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100', darkBg: 'dark:bg-orange-900/30' },
  '华为': { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-100', darkBg: 'dark:bg-red-900/30' },
  'Netgear': { text: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-100', darkBg: 'dark:bg-slate-900/30' },
  'Linksys': { text: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-100', darkBg: 'dark:bg-cyan-900/30' },
  'Xiaomi': { text: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100', darkBg: 'dark:bg-orange-900/30' },
  'Huawei': { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-100', darkBg: 'dark:bg-red-900/30' },
};

const DEFAULT_BRAND_COLOR = { text: 'text-zinc-600 dark:text-zinc-400', bg: 'bg-zinc-100', darkBg: 'dark:bg-zinc-900/30' };

function getBrandGradient(brand: string): string {
  return BRAND_GRADIENTS[brand] || DEFAULT_GRADIENT;
}

function getBrandColor(brand: string): { text: string; bg: string; darkBg: string } {
  return BRAND_COLORS[brand] || DEFAULT_BRAND_COLOR;
}

export function RouterCard({ router, onQuickView }: RouterCardProps) {
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const isSelected = isInComparison(router.id);

  const toggleCompare = useCallback((e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSelected) {
      removeRouter(router.id);
      showToast(t('toast.removedFromCompare'), 'info');
    } else {
      const added = addRouter(router.id);
      if (!added) {
        showToast(t('toast.compareFull'), 'warning');
      } else {
        showToast(t('toast.addedToCompare'), 'success');
      }
    }
  }, [isSelected, router.id, addRouter, removeRouter, showToast, t]);

  const handleQuickView = useCallback((e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(router);
  }, [onQuickView, router]);

  const brandColors = getBrandColor(router.brand);

  return (
    <Link href={`/routers/${router.id}`} className="group relative block h-full">
      <article className="card-hover group/card h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        {/* Image Container */}
        <div className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${getBrandGradient(router.brand)}`}>
          <Image
            src={getRouterImage(router.id, router.brand)}
            alt={`${router.brand} ${router.model}`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {/* WiFi Standard Badge */}
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3">
            <span className="rounded-full bg-brand-600/90 px-2 py-1 text-xs font-bold text-white shadow-sm shadow-brand-500/30 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[11px]">
              {router.wifi_standard}
            </span>
          </div>

          {/* Action Buttons - Only visible on hover (desktop) */}
          <div className="absolute top-2 right-2 flex flex-col gap-1.5 sm:top-3 sm:right-3 sm:gap-2 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100" role="group" aria-label={t('card.addToCompare')}>
            <button
              onClick={toggleCompare}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition-all touch-target sm:h-10 sm:w-10 ${
                isSelected
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30'
                  : 'bg-white/90 text-zinc-600 backdrop-blur-sm hover:bg-brand-600 hover:text-white dark:bg-zinc-800/90 dark:text-zinc-400 dark:hover:bg-brand-600 dark:hover:text-white'
              }`}
              aria-label={isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}
              title={isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}
              aria-pressed={isSelected}
            >
              {isSelected ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
            </button>

            {onQuickView && (
              <button
                onClick={handleQuickView}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-600 backdrop-blur-sm transition-all hover:bg-blue-600 hover:text-white touch-target sm:h-10 sm:w-10 dark:bg-zinc-800/90 dark:text-zinc-400 dark:hover:bg-blue-600 dark:hover:text-white"
                aria-label={t('card.quickView')}
                title={t('card.quickView')}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Content Container */}
        <div className="flex flex-col p-4 sm:p-5">
          {/* Brand Badge & Model */}
          <div className="mb-2 flex items-center gap-2">
            <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${brandColors.text} ${brandColors.bg} ${brandColors.darkBg}`}>
              {router.brand}
            </span>
          </div>

          <h3 className="mb-3 text-base font-bold text-zinc-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 sm:text-lg">
            {router.model}
          </h3>

          {/* Quick Specs */}
          <div className="mb-3 space-y-1 text-xs text-zinc-500 sm:text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 flex-shrink-0 text-zinc-400" />
                <span>CPU</span>
              </span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.cpu.split('(')[0]}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MemoryStick className="h-3.5 w-3.5 flex-shrink-0 text-zinc-400" />
                <span>RAM</span>
              </span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.ram}</span>
            </div>
          </div>

          {/* View Details Link */}
          <div className="mt-auto flex items-center text-sm font-medium text-brand-600 dark:text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">
            {t('card.viewDetails')}
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </article>
    </Link>
  );
}
