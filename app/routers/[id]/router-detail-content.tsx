// Filename: app/routers/[id]/router-detail-content.tsx
// Version: v0.13.24

'use client';

import Image from 'next/image';
import type { MouseEvent } from 'react';
import type { RouterSpec } from '@/lib/types/router';
import { SpecTable } from '@/components/spec-table';
import { Reviews } from '@/components/reviews';
import { ProductJsonLd } from '@/components/json-ld';
import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { useSettings } from '@/context/settings-context';
import { ArrowLeft, Share2, ExternalLink } from 'lucide-react';
import { getRouterImage } from '@/lib/router-images';

interface RouterDetailContentProps {
  router: RouterSpec;
}

// 仅允许 https 外链，避免数据扩充时引入 javascript: 等危险协议
function safeExternalUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function RouterDetailContent({ router }: RouterDetailContentProps) {
  const { t } = useTranslation();
  const { showModelImage } = useSettings();
  const productUrl = safeExternalUrl(router.product_url);

  const handleShare = (_event: MouseEvent<HTMLButtonElement>) => {
    const url = window.location.href;
    if (typeof navigator.share === 'function') {
      // 用户取消分享会产生 AbortError，必须显式吞掉
      void navigator
        .share({ title: `${router.brand} ${router.model}`, url })
        .catch(() => undefined);
    } else if (navigator.clipboard) {
      void navigator.clipboard.writeText(url).catch(() => undefined);
    }
  };

  return (
    <>
      <ProductJsonLd router={router} />
      <div id="router-detail-page" className="mx-auto max-w-5xl space-y-6 sm:space-y-8 px-4">
        <nav
          id="breadcrumb-nav"
          aria-label="Breadcrumb"
          className="flex items-center text-xs sm:text-sm text-zinc-500 dark:text-zinc-400"
        >
          <ol className="flex items-center gap-1.5 sm:gap-2">
            <li>
              <Link
                href="/"
                className="hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {t('nav.home')}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href="/routers"
                className="hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                {t('nav.allRouters')}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-zinc-600 dark:text-zinc-300" aria-current="page">
              {router.name}
            </li>
          </ol>
        </nav>

        <Link
          href="/routers"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 transition-colors hover:text-zinc-900 dark:hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {t('detail.backToList')}
        </Link>

        <div id="router-hero-section" className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          <div
            id="router-image-container"
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
          >
            <Image
              src={
                showModelImage
                  ? getRouterImage(router.id, router.brand, router.model)
                  : '/images/placeholder-router.svg'
              }
              alt={`${router.brand} ${router.model}`}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div
            id="router-info-section"
            className="flex flex-col justify-center space-y-4 sm:space-y-6"
          >
            <div id="router-title-section">
              <span className="mb-1.5 sm:mb-2 inline-block rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800/50 px-2.5 sm:px-3 py-0.5 sm:py-1 text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {router.brand_zh}
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-zinc-900 dark:text-white">
                {router.name}
              </h1>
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
              <span
                className={`rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium ${router.status === 'active' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-zinc-500/10 text-zinc-500 dark:text-zinc-400'}`}
              >
                {router.status === 'active'
                  ? t('detail.statusActive')
                  : t('detail.statusDiscontinued')}
              </span>
            </div>

            {router.description && (
              <p
                id="router-description"
                className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
              >
                {router.description}
              </p>
            )}

            <div id="router-hardware-info" className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <span className="w-16 sm:w-20 font-medium">{t('spec.cpu')}</span>
                <span className="font-mono text-zinc-900 dark:text-white">{router.cpu}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <span className="w-16 sm:w-20 font-medium">{t('spec.ram')}</span>
                <span className="font-mono text-zinc-900 dark:text-white">{router.ram}</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
                <span className="w-16 sm:w-20 font-medium">{t('spec.flash')}</span>
                <span className="font-mono text-zinc-900 dark:text-white">{router.flash}</span>
              </div>
            </div>

            <div id="router-action-buttons" className="flex flex-wrap gap-2 sm:gap-3">
              <button
                id="detail-share-btn"
                type="button"
                onClick={handleShare}
                className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-zinc-700 dark:text-white transition-colors hover:border-zinc-400 dark:hover:bg-zinc-700"
              >
                <Share2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {t('detail.share')}
              </button>
              <Link
                href="/compare"
                className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-brand-600 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-brand-500"
              >
                {t('card.addToCompare')}
                <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
              {productUrl && (
                <a
                  href={productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-zinc-700 dark:text-white transition-colors hover:border-zinc-400 dark:hover:bg-zinc-700"
                >
                  {t('detail.officialSite')}
                  <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <section
          id="router-specs-section"
          className="space-y-3 sm:space-y-4"
          aria-labelledby="specs-heading"
        >
          <h2
            id="specs-heading"
            className="border-b border-zinc-200 dark:border-zinc-800 pb-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white"
          >
            {t('detail.specs')}
          </h2>
          <SpecTable router={router} />
        </section>

        <section
          id="router-reviews-section"
          className="space-y-3 sm:space-y-4"
          aria-labelledby="reviews-heading"
        >
          <h2
            id="reviews-heading"
            className="border-b border-zinc-200 dark:border-zinc-800 pb-2 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white"
          >
            {t('detail.reviews')}
          </h2>
          <Reviews routerId={router.id} />
        </section>
      </div>
    </>
  );
}
