// Filename: components/quick-view-modal.tsx
// Version: v0.11.0

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { RouterSpec } from '@/lib/types/router';
import { useTranslation } from '@/context/translation-context';
import { useComparison } from '@/context/comparison-context';
import { useToast } from '@/context/toast-context';
import { X, ExternalLink, Wifi, Cpu, MemoryStick, Plus, Check } from 'lucide-react';
import { getRouterImage } from '@/lib/router-images';

interface QuickViewModalProps {
  router: RouterSpec;
  onClose: () => void;
}

export function QuickViewModal({ router, onClose }: QuickViewModalProps) {
  const { t } = useTranslation();
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const { showToast } = useToast();
  const modalRef = useRef<HTMLDivElement>(null);
  const selected = isInComparison(router.id);

  const handleToggleCompare = () => {
    if (isInComparison(router.id)) {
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
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    // Store original overflow value for proper restoration
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      // Restore original overflow to prevent residual state
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-zinc-900 shadow-2xl"
      >
        {/* Close Button - Mobile Optimized */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-600 shadow-lg backdrop-blur-sm transition-colors hover:bg-white hover:text-zinc-900 dark:bg-zinc-800/90 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white touch-target md:right-4 md:top-4"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="relative aspect-[4/3] w-full md:w-2/5">
            <Image
              src={getRouterImage(router.id, router.brand)}
              alt={`${router.brand} ${router.model}`}
              fill
              className="object-cover"
              priority
            />

            {/* WiFi Badge */}
            <div className="absolute bottom-3 left-3">
              <span className="rounded-full bg-brand-600/90 px-3 py-1.5 text-sm font-bold text-white backdrop-blur-sm shadow-sm shadow-brand-500/30">
                {router.wifi_standard}
              </span>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-1 flex-col p-5 md:p-8">
            {/* Header */}
            <div className="mb-4">
              <span className="mb-2 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                {router.brand}
              </span>
              <h2 id="modal-title" className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white md:text-3xl">
                {router.model}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{router.price_range}</p>
            </div>

            {/* Quick Specs */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                  <Wifi className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('spec.wirelessSpeed')}</p>
                  <p className="font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.wireless_speed}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
                  <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('spec.cpu')}</p>
                  <p className="truncate font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.cpu.split('(')[0]}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
                  <MemoryStick className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('spec.ram')}</p>
                  <p className="font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.ram}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30">
                  <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('spec.ports')}</p>
                  <p className="truncate font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.ports}</p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">{t('spec.features')}</h3>
              <div className="flex flex-wrap gap-2">
                {router.features.slice(0, 6).map((feature) => (
                  <span key={feature} className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {feature}
                  </span>
                ))}
                {router.features.length > 6 && (
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-900/30 dark:text-brand-400">
                    +{router.features.length - 6}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/routers/${router.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-bold text-white transition-colors hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 touch-target"
              >
                {t('card.viewDetails')}
                <ExternalLink className="h-4 w-4" />
              </Link>
              <button
                onClick={handleToggleCompare}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full border px-6 py-3 font-bold transition-colors touch-target ${
                  selected
                    ? 'border-brand-600 bg-brand-50 text-brand-600 hover:bg-brand-100 dark:border-brand-500 dark:bg-brand-900/20 dark:text-brand-400 dark:hover:bg-brand-900/30'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {selected ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                {selected ? t('card.removeFromCompare') : t('card.addToCompare')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
