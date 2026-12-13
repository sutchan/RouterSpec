// Filename: app/brands/brands-content.tsx
// Version: v0.13.56

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, Database, Radar } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { BrandCard } from './brand-card';
import { getBrandLogo } from '@/lib/brand-logos';
import type { BrandProfile } from '@/lib/brand-profile-types';

export type BrandWithCount = BrandProfile & { count: number };

interface BrandsContentProps {
  profiles: BrandWithCount[];
  routerCount: number;
}

export function BrandsContent({ profiles, routerCount }: BrandsContentProps) {
  const { t, interpolate } = useTranslation();
  const inData = profiles.filter((profile) => profile.count > 0);
  const watchlist = profiles.filter((profile) => profile.count === 0);

  return (
    <div id="brands-page" className="page-container py-8 sm:py-10">
      <PageBreadcrumb
        id="brands-breadcrumb"
        items={[{ label: t('nav.home'), href: '/' }, { label: t('nav.brands') }]}
      />

      <section id="brands-hero" className="max-w-3xl">
        <div className="mb-2 flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
            {t('brandDirectory.eyebrow')}
          </span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          {t('brandDirectory.title')}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {interpolate(t('brandDirectory.subtitle'), { brands: profiles.length })}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
          {interpolate(t('brandDirectory.intro'), {
            inData: inData.length,
            routers: routerCount,
            watchlist: watchlist.length,
          })}
        </p>
      </section>

      <section
        id="brands-stats"
        className="mt-6 grid grid-cols-3 gap-3 sm:max-w-xl"
        aria-label={t('brandDirectory.title')}
      >
        {[
          {
            key: 'brands',
            label: t('brandDirectory.statBrands'),
            value: profiles.length,
            Icon: Building2,
          },
          {
            key: 'in-data',
            label: t('brandDirectory.statInData'),
            value: inData.length,
            Icon: Radar,
          },
          {
            key: 'routers',
            label: t('brandDirectory.statRouters'),
            value: routerCount,
            Icon: Database,
          },
        ].map(({ key, label, value, Icon }) => (
          <div
            key={key}
            id={`brands-stat-${key}`}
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

      <nav id="brands-index" className="mt-8" aria-label={t('brandDirectory.indexLabel')}>
        <h2 className="text-sm font-bold text-zinc-900 dark:text-white">
          {t('brandDirectory.indexLabel')}
        </h2>
        <div id="brands-index-list" className="mt-3 flex flex-wrap gap-2">
          {profiles.map((profile) => {
            const logo = getBrandLogo(profile.slug);
            return (
              <a
                key={profile.slug}
                href={`#brand-card-${profile.slug}`}
                id={`brands-index-link-${profile.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:border-brand-300 hover:text-brand-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-700 dark:hover:text-brand-300"
              >
                {logo ? (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white p-0.5">
                    <Image
                      id={`brands-index-logo-${profile.slug}`}
                      src={logo}
                      alt=""
                      width={24}
                      height={24}
                      className="h-full w-full object-contain"
                    />
                  </span>
                ) : null}
                {profile.brandZh}
                <span className="text-[10px] font-medium text-zinc-400">{profile.brand}</span>
              </a>
            );
          })}
        </div>
      </nav>

      <section id="brands-in-data" className="mt-10">
        <div className="max-w-2xl">
          <h2 className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
            {t('brandDirectory.sectionInData')}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            {t('brandDirectory.sectionInDataDesc')}
          </p>
        </div>
        <div
          id="brands-in-data-grid"
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {inData.map((profile) => (
            <BrandCard key={profile.slug} profile={profile} count={profile.count} />
          ))}
        </div>
      </section>

      <section id="brands-watchlist" className="mt-10">
        <div className="max-w-2xl">
          <h2 className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
            {t('brandDirectory.sectionWatchlist')}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
            {t('brandDirectory.sectionWatchlistDesc')}
          </p>
        </div>
        <div
          id="brands-watchlist-grid"
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {watchlist.map((profile) => (
            <BrandCard key={profile.slug} profile={profile} count={0} />
          ))}
        </div>
      </section>

      <section
        id="brands-footer-cta"
        className="mt-10 flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/60 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
            {t('brandDirectory.ctaTitle')}
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {t('brandDirectory.ctaDesc')}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/routers"
            id="brands-cta-routers"
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            {t('brandDirectory.viewModels')}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/compare"
            id="brands-cta-compare"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:border-brand-300 hover:text-brand-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
          >
            {t('nav.compare')}
          </Link>
        </div>
      </section>

      <p
        id="brands-disclaimer"
        className="mt-6 text-xs leading-relaxed text-zinc-400 dark:text-zinc-500"
      >
        {t('brandDirectory.note')}
      </p>
    </div>
  );
}
