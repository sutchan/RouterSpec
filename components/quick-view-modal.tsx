// Filename: components/quick-view-modal.tsx
// Version: v0.7.1

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/context/translation-context';
import type { RouterSpec } from '@/lib/types/router';
import { useComparison } from '@/context/comparison-context';
import Link from 'next/link';
import { X, Plus, Check, Eye } from 'lucide-react';
import { useClickOutside } from '@/hooks/use-click-outside';
import { getRouterImage } from '@/lib/router-images';

interface QuickViewModalProps {
  router: RouterSpec;
  onClose: () => void;
}

export function QuickViewModal({ router, onClose }: QuickViewModalProps) {
  const { t } = useTranslation();
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const modalRef = useRef<HTMLDivElement>(null);
  
  const isSelected = isInComparison(router.id);

  useClickOutside(modalRef, onClose);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const toggleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSelected) {
      removeRouter(router.id);
    } else {
      addRouter(router.id);
    }
  };

  return (
    <div
      id="quick-view-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        id="quick-view-modal"
        ref={modalRef}
        className="relative w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-70 transition-opacity hover:opacity-100"
          aria-label={t('modal.close')}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[4/3] bg-zinc-100 dark:bg-zinc-950">
          <Image
            src={getRouterImage(router.id, router.brand, router.model)}
            alt={`${router.brand} ${router.model}`}
            fill
            className="object-cover"
          />
        </div>

        <div className="p-6">
          <div className="mb-2 flex items-center justify-between">
            <span className="rounded-full border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/50 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              {router.brand}
            </span>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">{router.wifi_standard}</span>
          </div>

          <h3 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white">{router.model}</h3>

          <div className="mb-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">CPU</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.cpu}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">RAM</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.ram}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Flash</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.flash}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Wireless</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.wireless_speed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 dark:text-zinc-400">Ports</span>
              <span className="font-mono text-zinc-700 dark:text-zinc-300">{router.ports}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={toggleCompare}
              className={`flex-1 flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                isSelected
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-700'
              }`}
            >
              {isSelected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {isSelected ? t('card.removeFromCompare') : t('card.addToCompare')}
            </button>
            <Link
              href={`/routers/${router.id}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-white transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-700"
            >
              <Eye className="h-4 w-4" />
              {t('modal.viewFullDetails')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}