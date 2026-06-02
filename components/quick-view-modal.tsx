// Filename: components/quick-view-modal.tsx
// Version: v0.7.1

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { RouterSpec } from '@/lib/types/router';
import { useTranslation } from '@/context/translation-context';
import { X, ExternalLink, Wifi, Cpu, MemoryStick } from 'lucide-react';
import { getRouterImage } from '@/lib/router-images';

interface QuickViewModalProps {
  router: RouterSpec;
  onClose: () => void;
}

export function QuickViewModal({ router, onClose }: QuickViewModalProps) {
  const { t } = useTranslation();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="mobile-modal animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div
        ref={modalRef}
        className="relative mx-auto my-4 max-h-[calc(100vh-2rem)] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 shadow-2xl md:my-8"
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
              src={getRouterImage(router.id, router.brand, router.model)}
              alt={`${router.brand} ${router.model}`}
              fill
              className="object-cover"
              priority
            />
            
            {/* WiFi Badge */}
            <div className="absolute bottom-3 left-3">
              <span className="rounded-full bg-black/70 px-3 py-1.5 text-sm font-mono font-bold text-white backdrop-blur-sm">
                {router.wifi_standard}
              </span>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-1 flex-col p-5 md:p-8">
            {/* Header */}
            <div className="mb-4">
              <span className="mb-2 inline-block rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400">
                {router.brand}
              </span>
              <h2 id="modal-title" className="text-2xl font-bold text-zinc-900 dark:text-white md:text-3xl">
                {router.model}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{router.price_range}</p>
            </div>

            {/* Quick Specs */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                  <Wifi className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Wireless</p>
                  <p className="font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.wireless_speed}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">CPU</p>
                  <p className="truncate font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.cpu.split('(')[0]}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                  <MemoryStick className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">RAM</p>
                  <p className="font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.ram}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                  <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Ports</p>
                  <p className="truncate font-mono text-sm font-medium text-zinc-900 dark:text-white">{router.ports}</p>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">Key Features</h3>
              <div className="flex flex-wrap gap-2">
                {router.features.slice(0, 6).map((feature) => (
                  <span key={feature} className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {feature}
                  </span>
                ))}
                {router.features.length > 6 && (
                  <span className="rounded-md bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
                    +{router.features.length - 6} more
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/routers/${router.id}`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-bold text-white transition-colors hover:bg-emerald-500 touch-target"
              >
                {t('card.viewDetails')}
                <ExternalLink className="h-4 w-4" />
              </Link>
              <Link
                href="/compare"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-6 py-3 font-bold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 touch-target"
              >
                {t('nav.compare')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
