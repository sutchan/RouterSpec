// Filename: components/router-card.tsx
// Version: v0.13.28

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { memo, useCallback, type MouseEvent } from 'react';
import type { RouterSummary } from '@/lib/types/router-summary';
import { getBrandStyle } from '@/lib/brand-config';
import { getRouterImage, hasRouterImage } from '@/lib/router-images';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { useToast } from '@/context/toast-context';
import { Plus, Check, ArrowRight, Eye, Router as RouterIcon } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface RouterCardProps {
  router: RouterSummary;
  onQuickView?: (router: RouterSummary) => void;
}

function RouterCardComponent({ router, onQuickView }: RouterCardProps) {
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const { t } = useTranslation();
  const { showModelImage } = useSettings();
  const { showToast } = useToast();
  const isSelected = isInComparison(router.id);

  const toggleCompare = useCallback(
    (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (isSelected) {
        removeRouter(router.id);
        showToast(t('toast.compareRemoved'), 'info');
      } else {
        const added = addRouter(router.id);
        showToast(
          added ? t('toast.compareAdded') : t('toast.compareMax'),
          added ? 'success' : 'warning',
        );
      }
    },
    [isSelected, router.id, addRouter, removeRouter, showToast, t],
  );

  const handleQuickView = useCallback(
    (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onQuickView?.(router);
    },
    [onQuickView, router],
  );

  const brandStyle = getBrandStyle(router.brand);
  const modelImage =
    showModelImage && hasRouterImage(router.id)
      ? getRouterImage(router.id, router.brand, router.model)
      : null;
  const cpuShort = router.cpu?.split('(')[0]?.trim() || '—';
  const speedShort = router.wireless_speed?.split('(')[0]?.trim() || '—';

  return (
    <Link href={`/routers/${router.id}`} className="group relative block h-full">
      <Card
        id={`router-card-${router.id}`}
        className="card-hover group/card flex h-full flex-col overflow-hidden"
      >
        {/* 品牌色顶部细条：保留品牌识别，不占用内容空间 */}
        <div
          aria-hidden="true"
          className={`h-1 w-full flex-shrink-0 bg-gradient-to-r ${brandStyle.gradient}`}
        />

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          {/* Brand + 紧凑机型缩略图 */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className={cn(
                  'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg',
                  brandStyle.bg,
                  brandStyle.darkBg,
                )}
              >
                <RouterIcon className={cn('h-4 w-4', brandStyle.text)} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
                  {router.brand}
                </p>
                <p className="truncate text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  {router.brand_zh}
                </p>
              </div>
            </div>

            {modelImage && (
              <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-lg border border-zinc-100 bg-white">
                <Image
                  src={modelImage}
                  alt={`${router.brand} ${router.model}`}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
            )}
          </div>

          {/* Model + WiFi Standard */}
          <div className="mt-3 flex items-center gap-2">
            <h3 className="min-w-0 flex-1 truncate text-base font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 sm:text-lg">
              {router.model}
            </h3>
            <Badge className="shrink-0 bg-brand-600/90 px-2 py-0.5 text-[10px] text-white shadow-sm shadow-brand-500/20 backdrop-blur-sm">
              {router.wifi_standard}
            </Badge>
          </div>

          {/* Key Specs */}
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                {t('spec.cpu')}
              </dt>
              <dd
                className="mt-0.5 truncate font-mono text-xs text-zinc-700 dark:text-zinc-300"
                title={router.cpu}
              >
                {cpuShort}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                {t('spec.ram')}
              </dt>
              <dd className="mt-0.5 truncate font-mono text-xs text-zinc-700 dark:text-zinc-300">
                {router.ram}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                {t('spec.wirelessSpeed')}
              </dt>
              <dd
                className="mt-0.5 truncate font-mono text-xs text-zinc-700 dark:text-zinc-300"
                title={router.wireless_speed}
              >
                {speedShort}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                {t('spec.priceRange')}
              </dt>
              <dd className="mt-0.5 truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {router.price_range || '—'}
              </dd>
            </div>
          </dl>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800">
            <div className="flex items-center gap-1.5">
              <button
                onClick={toggleCompare}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors touch-target',
                  isSelected
                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm shadow-brand-500/20'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-brand-300 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-700 dark:hover:text-brand-300',
                )}
                aria-label={isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}
                aria-pressed={isSelected}
              >
                {isSelected ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {isSelected ? t('compare.selected') : t('nav.compare')}
              </button>

              {onQuickView && (
                <button
                  onClick={handleQuickView}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-blue-300 hover:text-blue-600 touch-target dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-blue-700 dark:hover:text-blue-400"
                  aria-label={t('card.quickView')}
                  title={t('card.quickView')}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <span className="flex items-center gap-0.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
              {t('card.viewDetails')}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}

// 对比集合变化时只重渲染选中态变化的卡片
export const RouterCard = memo(RouterCardComponent);
