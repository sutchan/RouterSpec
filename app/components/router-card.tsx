// Filename: components/router-card.tsx
// Version: v0.13.55

'use client';

import Link from 'next/link';
import { memo, useCallback, type MouseEvent } from 'react';
import type { RouterSummary } from '@/lib/types/router-summary';
import { getBrandStyle } from '@/lib/brand-config';
import { getRouterImage, isBrandLogoFallback } from '@/lib/router-images';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { useToast } from '@/context/toast-context';
import { Plus, Check, ArrowRight, Eye } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { RouterCardSpecs } from '@/components/router-card-specs';
import { RouterCardMedia } from '@/components/router-card-media';
import { cn } from '@/lib/utils';

interface RouterCardProps {
  router: RouterSummary;
  onQuickView?: (router: RouterSummary) => void;
}

function RouterCardComponent({ router, onQuickView }: RouterCardProps) {
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const { t, locale } = useTranslation();
  const { showModelImage } = useSettings();
  const { showToast } = useToast();
  const isSelected = isInComparison(router.id);
  const displayName = getRouterDisplayName(router, locale);
  const descriptor = getRouterDescriptor(router, locale);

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
  // 关闭机型图偏好时继续显示中性占位图，保持图台尺寸稳定
  const imageSrc = showModelImage
    ? getRouterImage(router.id, router.brand)
    : '/images/placeholder-router.svg';
  const isLogoFallback = showModelImage && isBrandLogoFallback(router.id, router.brand);

  return (
    <article
      id={`router-card-${router.id}`}
      className="group relative block h-full"
      aria-labelledby={`router-card-title-${router.id}`}
    >
      <Card className="card-hover group/card flex h-full flex-col overflow-hidden">
        <RouterCardMedia
          router={router}
          displayName={displayName}
          descriptor={descriptor}
          imageSrc={imageSrc}
          gradient={brandStyle.gradient}
          isLogoFallback={isLogoFallback}
        />

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          {/* 品牌作为眉标，型号作为主标题，让产品图之后再读参数 */}
          <p className="mb-1 truncate text-[10px] font-bold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
            {router.brand_zh}
          </p>
          <h3
            id={`router-card-title-${router.id}`}
            className="min-w-0 truncate text-lg font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 sm:text-xl"
          >
            <Link
              href={`/routers/${router.id}`}
              className="block truncate rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              {router.model}
            </Link>
          </h3>
          {descriptor && (
            <p className="mt-1 truncate text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {descriptor}
            </p>
          )}

          <RouterCardSpecs
            cpu={router.cpu}
            ram={router.ram}
            wirelessSpeed={router.wireless_speed}
            flash={router.flash}
          />

          {/* Actions */}
          <div className="relative z-10 mt-auto flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleCompare}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors touch-target',
                  isSelected
                    ? 'border-brand-600 bg-brand-600 text-white shadow-sm shadow-brand-500/20'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-brand-300 hover:text-brand-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-700 dark:hover:text-brand-300',
                )}
                aria-label={`${isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}: ${displayName}`}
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
                  type="button"
                  onClick={handleQuickView}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-blue-300 hover:text-blue-600 touch-target dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-blue-700 dark:hover:text-blue-400"
                  aria-label={`${t('card.quickView')}: ${displayName}`}
                  title={t('card.quickView')}
                >
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <Link
              id={`router-card-detail-${router.id}`}
              href={`/routers/${router.id}`}
              className="flex items-center gap-0.5 text-xs font-semibold text-brand-600 dark:text-brand-400"
            >
              {t('card.viewDetails')}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Card>
    </article>
  );
}

// 对比集合变化时只重渲染选中态变化的卡片
export const RouterCard = memo(RouterCardComponent);
