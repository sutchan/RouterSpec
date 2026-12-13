// Filename: app/brands/[slug]/brand-detail-hero.tsx
// Version: v0.13.56

'use client';

import Image from 'next/image';
import { Layers, Radar, Zap } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { getBrandLogo } from '@/lib/brand-logos';
import type { BrandProfile } from '@/lib/brand-profile-types';
import type { RouterSummary } from '@/lib/types/router-summary';

interface BrandDetailHeroProps {
  profile: BrandProfile;
  models: RouterSummary[];
}

export function BrandDetailHero({ profile, models }: BrandDetailHeroProps) {
  const { t, interpolate } = useTranslation();
  const logo = getBrandLogo(profile.slug);
  const wifi7 = models.filter((router) => router.wifi_standard === 'WiFi 7').length;
  const wifi6 = models.filter((router) => router.wifi_standard === 'WiFi 6').length;
  const latest = models[0];
  const brand = profile.brandZh;
  const heading = latest
    ? interpolate(t('brandDetail.headingModels'), { brand })
    : interpolate(t('brandDetail.headingProfile'), { brand });
  const intro = latest
    ? interpolate(t('brandDetail.introModels'), { brand, count: models.length, wifi7, wifi6 })
    : interpolate(t('brandDetail.introEmpty'), { brand });

  const stats = [
    { key: 'models', label: t('brandDetail.statModels'), value: models.length, Icon: Layers },
    { key: 'wifi7', label: t('brandDetail.statWifi7'), value: wifi7, Icon: Zap },
    {
      key: 'latest',
      label: t('brandDetail.statLatest'),
      value: latest?.release_date.slice(0, 4) ?? t('brandDetail.unknown'),
      Icon: Radar,
    },
    {
      key: 'founded',
      label: t('brandDetail.statFounded'),
      value: profile.founded ?? t('brandDetail.unknown'),
      Icon: Radar,
    },
  ];

  return (
    <>
      <header id="brand-detail-hero" className="max-w-3xl">
        <div className="flex items-center gap-4">
          <div
            id="brand-detail-logo"
            className="flex h-16 w-20 shrink-0 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {logo ? (
              <Image
                id={`brand-detail-logo-image-${profile.slug}`}
                src={logo}
                alt={interpolate(t('brandDetail.logoAlt'), { brand })}
                width={64}
                height={64}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-lg font-extrabold text-zinc-700 dark:text-zinc-200">
                {profile.brand.slice(0, 2)}
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span
                id="brand-detail-eyebrow"
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400"
              >
                {interpolate(t('brandDetail.eyebrow'), { brand: profile.brand })}
              </span>
            </div>
            <h1
              id="brand-detail-title"
              className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl"
            >
              {heading}
            </h1>
          </div>
        </div>
        <p
          id="brand-detail-intro"
          className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
        >
          {intro}
        </p>
      </header>

      <section
        id="brand-detail-stats"
        className="mt-6 grid grid-cols-2 gap-3 sm:max-w-2xl sm:grid-cols-4"
        aria-label={t('brandDetail.statsLabel')}
      >
        {stats.map(({ key, label, value, Icon }) => (
          <div
            key={key}
            id={`brand-stat-${key}`}
            className="rounded-xl border border-zinc-200/80 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <Icon className="h-4 w-4 text-brand-500" aria-hidden="true" />
            <div className="mt-1.5 text-xl font-extrabold tabular-nums text-zinc-900 dark:text-white">
              {value}
            </div>
            <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">{label}</div>
          </div>
        ))}
      </section>
    </>
  );
}
