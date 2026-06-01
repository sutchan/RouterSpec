// Filename: components/quick-view-modal.tsx
// Version: v0.7.1

'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/context/translation-context';
import type { RouterSpec } from '@/lib/types/router';
import { X, Cpu, HardDrive, Wifi, Network } from 'lucide-react';
import Link from 'next/link';
import { useClickOutside } from '@/hooks/use-click-outside';
import { getRouterImage } from '@/lib/router-images';

interface QuickViewModalProps {
  router: RouterSpec;
  onClose: () => void;
}

export function QuickViewModal({ router, onClose }: QuickViewModalProps) {
  const { t } = useTranslation();
  const modalRef = useRef<HTMLDivElement>(null);
  useClickOutside(modalRef, onClose);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition-colors"
        >
          <X className="h-5 w-5" />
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

          <div className="p-6 md:p-8 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-wider">
                  {router.brand}
                </span>
                <span className="text-xs text-zinc-400">•</span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">{router.release_date}</span>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-1">{router.model}</h3>
              <p className="text-lg text-zinc-600 dark:text-zinc-400">{router.price_range}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Wifi className="h-5 w-5 text-emerald-600 dark:text-emerald-500 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">WiFi Standard</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">{router.wifi_standard} ({router.wireless_speed})</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-500 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Processor</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">{router.cpu}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HardDrive className="h-5 w-5 text-purple-600 dark:text-purple-500 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Memory</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">{router.ram} RAM / {router.flash} Flash</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Network className="h-5 w-5 text-orange-600 dark:text-orange-500 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Ports</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">{router.ports}</div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href={`/routers/${router.id}`}
                className="block w-full rounded-lg bg-emerald-600 py-3 text-center font-bold text-white transition-colors hover:bg-emerald-500"
              >
                {t('modal.viewFullDetails')}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 -z-10" onClick={onClose} />
    </div>
  );
}
