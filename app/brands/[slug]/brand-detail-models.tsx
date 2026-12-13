// Filename: app/brands/[slug]/brand-detail-models.tsx
// Version: v0.13.56

'use client';

import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { RouterCard } from '@/components/router-card';
import type { BrandProfile } from '@/lib/brand-profile-types';
import type { RouterSummary } from '@/lib/types/router-summary';

interface BrandDetailModelsProps {
  profile: BrandProfile;
  models: RouterSummary[];
}

export function BrandDetailModels({ profile, models }: BrandDetailModelsProps) {
  const { t, locale, interpolate } = useTranslation();
  const origin = t(`brandDirectory.origin.${profile.origin}`);
  const facts = [
    { key: 'hq', label: t('brandDetail.factHq'), value: origin },
    {
      key: 'founded',
      label: t('brandDetail.factFounded'),
      value: profile.founded ?? t('brandDetail.unknown'),
    },
    {
      key: 'scale',
      label: t('brandDetail.factScale'),
      value: interpolate(t('brandDetail.modelsCount'), { count: models.length }),
    },
  ];

  return (
    <>
      <section id="brand-profile" className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
          {t('brandDetail.profileTitle')}
        </h2>
        <p
          id="brand-profile-intro"
          className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300"
        >
          {profile.intro[locale]}
        </p>
        <dl id="brand-profile-facts" className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          {facts.map((fact) => (
            <div
              key={fact.key}
              id={`brand-fact-${fact.key}`}
              className="rounded-lg bg-zinc-100/70 p-3 dark:bg-zinc-900/60"
            >
              <dt className="text-xs text-zinc-500 dark:text-zinc-400">{fact.label}</dt>
              <dd className="mt-1 font-semibold tabular-nums text-zinc-900 dark:text-white">
                {fact.value}
              </dd>
            </div>
          ))}
          <div
            id="brand-fact-official"
            className="rounded-lg bg-zinc-100/70 p-3 dark:bg-zinc-900/60"
          >
            <dt className="text-xs text-zinc-500 dark:text-zinc-400">
              {t('brandDetail.factOfficial')}
            </dt>
            <dd className="mt-1 truncate font-semibold">
              <a
                id="brand-official-link"
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 dark:text-brand-400"
              >
                {t('brandDetail.visitOfficial')}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {models.length > 0 && (
        <section id="brand-models" className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                {interpolate(t('brandDetail.modelsTitle'), { brand: profile.brandZh })}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {interpolate(t('brandDetail.modelsDesc'), { count: models.length })}
              </p>
            </div>
            <Link
              id="brand-models-filter-link"
              href={`/routers?brand=${encodeURIComponent(profile.brand)}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
            >
              {t('brandDetail.viewFiltered')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div
            id="brand-models-grid"
            className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {models.map((router) => (
              <RouterCard key={router.id} router={router} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
