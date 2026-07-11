// Filename: app/routers/[id]/router-detail-content.tsx
// Version: v0.11.0

'use client';

import Image from 'next/image';
import { routers } from '@/lib/data';
import { SpecTable } from '@/components/spec-table';
import { Reviews } from '@/components/reviews';
import { ProductJsonLd } from '@/components/json-ld';
import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { useComparison } from '@/context/comparison-context';
import { useToast } from '@/context/toast-context';
import { ArrowLeft, Share2, Plus, Check, Wifi } from 'lucide-react';
import { getRouterImage } from '@/lib/router-images';

interface RouterDetailContentProps {
  routerId: string;
}

export function RouterDetailContent({ routerId }: RouterDetailContentProps) {
  const router = routers.find((r) => r.id === routerId);
  const { t } = useTranslation();
  const { isInComparison, addRouter, removeRouter } = useComparison();
  const { showToast } = useToast();

  const handleToggleCompare = () => {
    if (!router) return;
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

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = router ? `${router.brand} ${router.model}` : document.title;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      } catch {
        // User cancelled or share failed, fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(t('toast.shareCopied'), 'success');
    } catch {
      // Fallback to execCommand for older browsers
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(t('toast.shareCopied'), 'success');
      } catch {
        showToast(t('toast.shareFailed'), 'error');
      }
    }
  };

  if (!router) {
    return (
      <div id="router-not-found" className="flex min-h-[50vh] sm:min-h-[60vh] flex-col items-center justify-center text-center px-4" role="alert">
        <div className="mb-4 sm:mb-6 rounded-full bg-zinc-100 dark:bg-zinc-900 p-4 sm:p-6">
          <Wifi className="h-10 w-10 sm:h-12 sm:w-12 text-zinc-400 dark:text-zinc-500" />
        </div>
        <h2 className="mb-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">{t('notFound.routerNotFound')}</h2>
        <Link href="/routers" className="mt-4 text-brand-600 dark:text-brand-500 hover:underline">
          {t('notFound.backToList')}
        </Link>
      </div>
    );
  }

  return (
    <>
      <ProductJsonLd routerId={router.id} />
      <div id="router-detail-page" className="mx-auto max-w-5xl space-y-6 sm:space-y-8 px-4">
        <nav id="breadcrumb-nav" aria-label="Breadcrumb" className="flex items-center text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          <ol className="flex items-center gap-1.5 sm:gap-2">
            <li>
              <Link href="/" className="hover:text-zinc-900 dark:hover:text-white transition-colors">{t('nav.home')}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/routers" className="hover:text-zinc-900 dark:hover:text-white transition-colors">{t('nav.allRouters')}</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-600 dark:text-zinc-300" aria-current="page">{router.brand} {router.model}</li>
          </ol>
        </nav>

        <Link href="/routers" className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {t('detail.backToList')}
        </Link>

        <div id="router-hero-section" className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          <div id="router-image-container" className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
            <Image
              src={getRouterImage(router.id, router.brand)}
              alt={`${router.brand} ${router.model}`}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div id="router-info-section" className="flex flex-col justify-center space-y-4 sm:space-y-6">
            <div id="router-title-section">
              <span className="mb-1.5 sm:mb-2 inline-block rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800/50 px-2.5 sm:px-3 py-0.5 sm:py-1 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {router.brand}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 dark:text-white">{router.model}</h1>
            </div>

            <div id="router-tags-section" className="flex flex-wrap gap-2 sm:gap-3">
              <span className="rounded-full bg-brand-500/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-brand-600 dark:text-brand-400">
                {router.wifi_standard}
              </span>
              <span className="rounded-full bg-blue-500/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400">
                {router.wireless_speed}
              </span>
              <span className="rounded-full bg-purple-500/10 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-purple-600 dark:text-purple-400">
                {router.price_range}
              </span>
            </div>

            <div id="router-hardware-info" className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <span className="w-16 sm:w-20 font-medium text-zinc-600 dark:text-zinc-500">CPU</span>
                <span className="font-mono text-zinc-900 dark:text-white">{router.cpu}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <span className="w-16 sm:w-20 font-medium text-zinc-600 dark:text-zinc-500">RAM</span>
                <span className="font-mono text-zinc-900 dark:text-white">{router.ram}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <span className="w-16 sm:w-20 font-medium text-zinc-600 dark:text-zinc-500">Flash</span>
                <span className="font-mono text-zinc-900 dark:text-white">{router.flash}</span>
              </div>
            </div>

            <div id="router-action-buttons" className="flex gap-2 sm:gap-3">
              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-zinc-700 dark:text-white transition-colors hover:border-zinc-400 dark:hover:bg-zinc-700"
              >
                <Share2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {t('detail.share')}
              </button>
              <button
                onClick={handleToggleCompare}
                className={`flex items-center gap-1.5 sm:gap-2 rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                  isInComparison(router.id)
                    ? 'border-2 border-brand-600 bg-brand-50 text-brand-600 hover:bg-brand-100 dark:bg-brand-900/20 dark:text-brand-400 dark:hover:bg-brand-900/30'
                    : 'bg-brand-600 text-white hover:bg-brand-500'
                }`}
              >
                {isInComparison(router.id) ? <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
                {isInComparison(router.id) ? t('card.removeFromCompare') : t('card.addToCompare')}
              </button>
            </div>
          </div>
        </div>

        <section id="router-specs-section" className="space-y-3 sm:space-y-4" aria-labelledby="specs-heading">
          <h2 id="specs-heading" className="border-b border-zinc-200 dark:border-zinc-800 pb-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
            {t('detail.specs')}
          </h2>
          <SpecTable router={router} />
        </section>

        <section id="router-reviews-section" className="space-y-3 sm:space-y-4" aria-labelledby="reviews-heading">
          <h2 id="reviews-heading" className="border-b border-zinc-200 dark:border-zinc-800 pb-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
            {t('detail.reviews')}
          </h2>
          <Reviews routerId={router.id} />
        </section>
      </div>
    </>
  );
}
