// Filename: app/components/quick-view-modal.tsx
// Version: v0.13.55

'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { RouterSummary } from '@/lib/types/router-summary';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { ExternalLink, Wifi, Cpu, MemoryStick } from 'lucide-react';
import { getRouterImage, isBrandLogoFallback } from '@/lib/router-images';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface QuickViewModalProps {
  router: RouterSummary | null;
  onClose: () => void;
}

export function QuickViewModal({ router, onClose }: QuickViewModalProps) {
  const { t, locale } = useTranslation();
  const { showModelImage } = useSettings();
  const isLogoFallback = !!router && showModelImage && isBrandLogoFallback(router.id, router.brand);
  const displayName = router ? getRouterDisplayName(router, locale) : '';
  const descriptor = router ? getRouterDescriptor(router, locale) : '';
  const brandLabel = router ? (locale === 'en' ? router.brand : router.brand_zh) : '';
  const accessibleName = descriptor ? `${displayName}，${descriptor}` : displayName;

  return (
    <Dialog
      open={!!router}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        {router && (
          <div id="quick-view-body" className="flex flex-col md:flex-row">
            {/* Image Section */}
            <div
              id="quick-view-media"
              className="relative aspect-square w-full overflow-hidden bg-white p-4 md:w-2/5"
            >
              <Image
                id="quick-view-image"
                src={
                  showModelImage
                    ? getRouterImage(router.id, router.brand)
                    : '/images/placeholder-router.svg'
                }
                alt={accessibleName}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className={isLogoFallback ? 'object-contain p-[35%]' : 'object-contain'}
              />

              {/* WiFi Badge */}
              <div className="absolute bottom-3 left-3">
                <Badge className="bg-brand-600/90 px-3 py-1.5 text-sm font-bold text-white shadow-sm shadow-brand-500/30 backdrop-blur-sm">
                  {router.wifi_standard}
                </Badge>
              </div>
            </div>

            {/* Content Section */}
            <div id="quick-view-content" className="flex flex-1 flex-col p-5 md:p-8">
              {/* Header */}
              <div id="quick-view-header" className="mb-4">
                <Badge variant="brand" className="mb-2">
                  {brandLabel}
                </Badge>
                <DialogTitle className="text-2xl md:text-3xl">{router.model}</DialogTitle>
                {descriptor && (
                  <p className="mt-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {descriptor}
                  </p>
                )}
                <DialogDescription className="mt-1 text-sm">{router.price_range}</DialogDescription>
              </div>

              {/* Quick Specs */}
              <div id="quick-view-specs" className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 dark:bg-brand-900/30">
                    <Wifi className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t('spec.wirelessSpeed')}
                    </p>
                    <p className="font-mono text-sm font-medium text-zinc-900 dark:text-white">
                      {router.wireless_speed}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
                    <Cpu className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('spec.cpu')}</p>
                    <p className="truncate font-mono text-sm font-medium text-zinc-900 dark:text-white">
                      {router.cpu?.split('(')[0] ?? '—'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
                    <MemoryStick className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('spec.ram')}</p>
                    <p className="font-mono text-sm font-medium text-zinc-900 dark:text-white">
                      {router.ram}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-800/30">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30">
                    <svg
                      className="h-5 w-5 text-amber-600 dark:text-amber-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">{t('spec.ports')}</p>
                    <p className="truncate font-mono text-sm font-medium text-zinc-900 dark:text-white">
                      {router.ports}
                    </p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div id="quick-view-features" className="mb-6">
                <h3 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">
                  {t('spec.features')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {router.features.slice(0, 6).map((feature) => (
                    <Badge key={feature} variant="secondary">
                      {feature}
                    </Badge>
                  ))}
                  {router.features.length > 6 && (
                    <Badge variant="brand">+{router.features.length - 6}</Badge>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div id="quick-view-actions" className="mt-auto flex flex-col gap-3 sm:flex-row">
                <Button asChild className="flex-1 font-bold">
                  <Link href={`/routers/${router.id}`}>
                    {t('card.viewDetails')}
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="flex-1 font-bold">
                  <Link href="/compare">{t('nav.compare')}</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
