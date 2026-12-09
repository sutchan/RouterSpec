// Filename: app/brands/brand-card.tsx
// Version: v0.13.40

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { getBrandStyle } from '@/lib/brand-config';
import { getBrandLogo } from '@/lib/brand-logos';
import type { BrandProfile } from '@/lib/brand-profile-types';

interface BrandCardProps {
  profile: BrandProfile;
  count: number;
}

export function BrandCard({ profile, count }: BrandCardProps) {
  const { t, locale, interpolate } = useTranslation();
  const style = getBrandStyle(profile.brand);
  const logo = getBrandLogo(profile.slug);
  const hasModels = count > 0;
  const monogram = profile.brand
    .replace(/[^A-Za-z0-9]/g, '')
    .slice(0, 2)
    .toUpperCase();
  const href = hasModels ? `/routers?brand=${encodeURIComponent(profile.brand)}` : profile.website;

  return (
    <article
      id={`brand-card-${profile.slug}`}
      aria-labelledby={`brand-name-${profile.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-brand-700"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-14 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-white ${
              logo
                ? 'p-1.5'
                : `bg-gradient-to-br ${style.gradient} ${style.text} text-sm font-extrabold tracking-tight`
            }`}
            aria-hidden="true"
          >
            {logo ? (
              <Image
                id={`brand-logo-${profile.slug}`}
                src={logo}
                alt=""
                width={56}
                height={44}
                className="h-full w-full object-contain"
              />
            ) : (
              monogram
            )}
          </div>
          <div>
            <h3
              id={`brand-name-${profile.slug}`}
              className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white"
            >
              {profile.brandZh}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400 dark:text-zinc-500">
              {profile.brand}
            </p>
          </div>
        </div>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            hasModels
              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
              : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
          }`}
        >
          {hasModels
            ? interpolate(t('brandDirectory.modelCount'), { count })
            : t('brandDirectory.pending')}
        </span>
      </div>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {profile.intro[locale]}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
        <span>{interpolate(t('brandDirectory.founded'), { year: profile.founded })}</span>
        <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
        <span>
          {t('brandDirectory.originLabel')}: {t(`brandDirectory.origin.${profile.origin}`)}
        </span>
      </div>

      <Link
        href={href}
        target={hasModels ? undefined : '_blank'}
        rel={hasModels ? undefined : 'noopener noreferrer'}
        className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
      >
        {hasModels ? t('brandDirectory.viewModels') : t('brandDirectory.officialSite')}
        {hasModels ? (
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        ) : (
          <ExternalLink className="h-3.5 w-3.5" />
        )}
      </Link>
    </article>
  );
}
