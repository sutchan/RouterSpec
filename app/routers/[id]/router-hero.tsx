// Filename: app/routers/[id]/router-hero.tsx
// Version: v0.13.55

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Share2 } from 'lucide-react';
import { useSettings } from '@/context/settings-context';
import { useTranslation } from '@/context/translation-context';
import { useToast } from '@/context/toast-context';
import { getRouterImage, isBrandLogoFallback } from '@/lib/router-images';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import type { RouterSpec } from '@/lib/types/router';

// 仅允许 https 外链，避免数据扩充时引入 javascript: 等危险协议
function safeExternalUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function RouterHero({ router }: { router: RouterSpec }) {
  const { t, locale } = useTranslation();
  const { showToast } = useToast();
  const { showModelImage } = useSettings();
  const productUrl = safeExternalUrl(router.product_url);
  const isLogoFallback = showModelImage && isBrandLogoFallback(router.id, router.brand);
  const displayName = getRouterDisplayName(router, locale);
  const descriptor = getRouterDescriptor(router, locale);
  const brandLabel = locale === 'en' ? router.brand : router.brand_zh;
  const accessibleName = descriptor ? `${displayName}，${descriptor}` : displayName;

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = { title: accessibleName, url };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        // 用户主动取消分享时保持静默，其余失败继续回退到剪贴板
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      showToast(t('share.copied'), 'success');
    } catch {
      showToast(t('share.failed'), 'error');
    }
  };

  return (
    <>
      <Link
        href="/routers"
        className="inline-flex items-center gap-2 text-xs text-zinc-500 transition-colors hover:text-zinc-900 sm:text-sm dark:text-zinc-400 dark:hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {t('detail.backToList')}
      </Link>

      <div id="router-hero-section" className="grid gap-6 sm:gap-8 lg:grid-cols-2">
        <div
          id="router-image-container"
          className="relative aspect-square overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 sm:p-6 dark:border-zinc-800 dark:bg-white"
        >
          <Image
            id="router-hero-image"
            src={
              showModelImage
                ? getRouterImage(router.id, router.brand)
                : '/images/placeholder-router.svg'
            }
            alt={accessibleName}
            fill
            className={isLogoFallback ? 'object-contain p-[35%]' : 'object-contain'}
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        <div
          id="router-info-section"
          className="flex flex-col justify-center space-y-4 sm:space-y-6"
        >
          <div id="router-title-section">
            <span className="mb-1.5 inline-block rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 sm:mb-2 sm:px-3 sm:py-1 sm:text-sm dark:border-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-400">
              {brandLabel}
            </span>
            <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl lg:text-4xl dark:text-white">
              {router.model}
            </h1>
            {descriptor && (
              <p className="mt-1.5 text-sm font-medium text-zinc-500 sm:text-base dark:text-zinc-400">
                {descriptor}
              </p>
            )}
          </div>

          <div id="router-tags-section" className="flex flex-wrap gap-2 sm:gap-3">
            <span className="rounded-full bg-brand-500/10 px-3 py-1.5 text-xs font-medium text-brand-600 sm:px-4 sm:py-2 sm:text-sm dark:text-brand-400">
              {router.wifi_standard}
            </span>
            <span className="rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-600 sm:px-4 sm:py-2 sm:text-sm dark:text-blue-400">
              {router.wireless_speed}
            </span>
            <span className="rounded-full bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-600 sm:px-4 sm:py-2 sm:text-sm dark:text-purple-400">
              {router.price_range}
            </span>
            <span
              className={`rounded-full px-3 py-1.5 text-xs font-medium sm:px-4 sm:py-2 sm:text-sm ${
                router.status === 'active'
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'bg-zinc-500/10 text-zinc-500 dark:text-zinc-400'
              }`}
            >
              {router.status === 'active'
                ? t('detail.statusActive')
                : t('detail.statusDiscontinued')}
            </span>
          </div>

          {router.description && (
            <p
              id="router-description"
              className="text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400"
            >
              {router.description}
            </p>
          )}

          <div id="router-hardware-info" className="space-y-2 text-xs sm:space-y-3 sm:text-sm">
            <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
              <span className="w-16 font-medium sm:w-20">{t('spec.cpu')}</span>
              <span className="font-mono text-zinc-900 dark:text-white">{router.cpu}</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
              <span className="w-16 font-medium sm:w-20">{t('spec.ram')}</span>
              <span className="font-mono text-zinc-900 dark:text-white">{router.ram}</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
              <span className="w-16 font-medium sm:w-20">{t('spec.flash')}</span>
              <span className="font-mono text-zinc-900 dark:text-white">{router.flash}</span>
            </div>
          </div>

          <div id="router-action-buttons" className="flex flex-wrap gap-2 sm:gap-3">
            <button
              id="detail-share-btn"
              type="button"
              onClick={() => void handleShare()}
              className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
            >
              <Share2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              {t('detail.share')}
            </button>
            <Link
              href="/compare"
              className="flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-brand-500 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {t('card.addToCompare')}
              <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
            {productUrl && (
              <a
                href={productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700"
              >
                {t('detail.officialSite')}
                <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
