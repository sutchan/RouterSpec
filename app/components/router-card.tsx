// Filename: components/router-card.tsx
// Refactored to use shadcn/ui primitives (Card, Badge, Button) — v0.13.16

'use client';

import Link from 'next/link';
import Image from 'next/image';
import type { MouseEvent } from 'react';
import type { RouterSpec } from '@/lib/types/router';
import { useComparison } from '@/context/comparison-context';
import { useTranslation } from '@/context/translation-context';
import { useToast } from '@/context/toast-context';
import { Plus, Check, ArrowRight, Eye, Cpu, MemoryStick } from 'lucide-react';
import { getRouterImage } from '@/lib/router-images';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RouterCardProps {
  router: RouterSpec;
  onQuickView?: (router: RouterSpec) => void;
}

export function RouterCard({ router, onQuickView }: RouterCardProps) {
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const { t } = useTranslation();
  const { showToast } = useToast();
  const isSelected = isInComparison(router.id);

  const toggleCompare = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSelected) {
      removeRouter(router.id);
      showToast(t('toast.compareRemoved'), 'info');
    } else {
      const added = addRouter(router.id);
      if (!added) {
        showToast(t('toast.compareMax'), 'warning');
      } else {
        showToast(t('toast.compareAdded'), 'success');
      }
    }
  };

  const handleQuickView = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(router);
  };

  const getBrandGradient = (brand: string) => {
    const gradients: Record<string, string> = {
      'ASUS': 'from-blue-50 to-indigo-100 dark:from-zinc-800 dark:to-zinc-700',
      'TP-Link': 'from-brand-50 to-emerald-100 dark:from-zinc-800 dark:to-zinc-700',
      'Xiaomi': 'from-orange-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-700',
      'Redmi': 'from-orange-50 to-amber-100 dark:from-zinc-800 dark:to-zinc-700',
      'Huawei': 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
      'Netgear': 'from-slate-50 to-gray-100 dark:from-zinc-800 dark:to-zinc-700',
      'Linksys': 'from-cyan-50 to-teal-100 dark:from-zinc-800 dark:to-zinc-700',
      'H3C': 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
      'ZTE': 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
      'Honor': 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
      'Mercusys': 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
      'Tenda': 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
      'Ruijie': 'from-sky-50 to-blue-100 dark:from-zinc-800 dark:to-zinc-700',
      'Ubiquiti': 'from-zinc-50 to-slate-100 dark:from-zinc-800 dark:to-zinc-700',
      'MikroTik': 'from-red-50 to-rose-100 dark:from-zinc-800 dark:to-zinc-700',
    };
    return gradients[brand] || 'from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-700';
  };

  const getBrandColor = (brand: string) => {
    const colors: Record<string, { text: string; bg: string; darkBg: string }> = {
      'ASUS': { text: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100', darkBg: 'dark:bg-blue-900/30' },
      'TP-Link': { text: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-100', darkBg: 'dark:bg-brand-900/30' },
      'Xiaomi': { text: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100', darkBg: 'dark:bg-orange-900/30' },
      'Redmi': { text: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100', darkBg: 'dark:bg-orange-900/30' },
      'Huawei': { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-100', darkBg: 'dark:bg-red-900/30' },
      'Netgear': { text: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-100', darkBg: 'dark:bg-slate-900/30' },
      'Linksys': { text: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-100', darkBg: 'dark:bg-cyan-900/30' },
      'H3C': { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-100', darkBg: 'dark:bg-red-900/30' },
      'ZTE': { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-100', darkBg: 'dark:bg-red-900/30' },
      'Honor': { text: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-100', darkBg: 'dark:bg-sky-900/30' },
      'Mercusys': { text: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-100', darkBg: 'dark:bg-sky-900/30' },
      'Tenda': { text: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-100', darkBg: 'dark:bg-sky-900/30' },
      'Ruijie': { text: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-100', darkBg: 'dark:bg-sky-900/30' },
      'Ubiquiti': { text: 'text-zinc-600 dark:text-zinc-400', bg: 'bg-zinc-100', darkBg: 'dark:bg-zinc-900/30' },
      'MikroTik': { text: 'text-red-600 dark:text-red-400', bg: 'bg-red-100', darkBg: 'dark:bg-red-900/30' },
    };
    return colors[brand] || { text: 'text-zinc-600 dark:text-zinc-400', bg: 'bg-zinc-100', darkBg: 'dark:bg-zinc-900/30' };
  };

  const brandColors = getBrandColor(router.brand);

  return (
    <Link href={`/routers/${router.id}`} className="group relative block h-full">
      <Card id="router-card" className="card-hover group/card h-full overflow-hidden">
        {/* Image Container */}
        <div id="router-card-media" className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${getBrandGradient(router.brand)}`}>
          <Image
            src={getRouterImage(router.id, router.brand, router.model)}
            alt={router.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />

          {/* WiFi Standard Badge */}
          <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3">
            <Badge className="bg-brand-600/90 text-white shadow-sm shadow-brand-500/30 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-[11px]">
              {router.wifi_standard}
            </Badge>
          </div>

          {/* Action Buttons - Only visible on hover (desktop) */}
          <div className="absolute top-2 right-2 flex flex-col gap-1.5 sm:top-3 sm:right-3 sm:gap-2 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100" role="group" aria-label="操作按钮">
            <button
              onClick={toggleCompare}
              className={cn(
                buttonVariants({ size: 'icon', variant: isSelected ? 'default' : 'secondary' }),
                'rounded-full backdrop-blur-sm touch-target h-8 w-8 sm:h-10 sm:w-10',
                !isSelected &&
                  'border-transparent bg-white/90 text-zinc-600 shadow-none hover:bg-brand-600 hover:text-white dark:bg-zinc-800/90 dark:text-zinc-400 dark:hover:bg-brand-600 dark:hover:text-white',
                isSelected && 'shadow-lg shadow-brand-500/30'
              )}
              aria-label={isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}
              title={isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}
              aria-pressed={isSelected}
            >
              {isSelected ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
            </button>

            {onQuickView && (
              <button
                onClick={handleQuickView}
                className={cn(
                  buttonVariants({ size: 'icon', variant: 'secondary' }),
                  'rounded-full bg-white/90 text-zinc-600 backdrop-blur-sm shadow-none hover:bg-blue-600 hover:text-white touch-target h-8 w-8 sm:h-10 sm:w-10 dark:bg-zinc-800/90 dark:text-zinc-400 dark:hover:bg-blue-600 dark:hover:text-white'
                )}
                aria-label={t('card.quickView')}
                title={t('card.quickView')}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Content Container */}
        <div id="router-card-body" className="flex flex-col p-4 sm:p-5">
          {/* Brand Badge & Model */}
          <div id="router-card-brand" className="mb-2 flex items-center gap-2">
            <Badge variant="secondary" className={cn('rounded-md font-semibold', brandColors.text, brandColors.bg, brandColors.darkBg)}>
              {router.brand_zh}
            </Badge>
          </div>

          <h3 className="mb-3 text-base font-bold text-zinc-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 sm:text-lg">
            {router.model}
          </h3>

          {/* Quick Specs */}
          <div id="router-card-specs" className="mb-3 space-y-1 text-xs text-zinc-500 sm:text-sm">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 flex-shrink-0 text-zinc-400" />
                <span>{t('spec.cpu')}</span>
              </span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.cpu.split('(')[0]}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MemoryStick className="h-3.5 w-3.5 flex-shrink-0 text-zinc-400" />
                <span>{t('spec.ram')}</span>
              </span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.ram}</span>
            </div>
          </div>

          {/* View Details Link */}
          <div id="router-card-cta" className="mt-auto flex items-center text-sm font-medium text-brand-600 dark:text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">
            {t('card.viewDetails')}
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </Card>
    </Link>
  );
}
