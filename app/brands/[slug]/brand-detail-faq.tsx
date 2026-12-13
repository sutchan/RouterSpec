// Filename: app/brands/[slug]/brand-detail-faq.tsx
// Version: v0.13.56

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import type { BrandProfile } from '@/lib/brand-profile-types';
import type { RouterSummary } from '@/lib/types/router-summary';

interface BrandDetailFaqProps {
  profile: BrandProfile;
  models: RouterSummary[];
  relatedBrands: Array<Pick<BrandProfile, 'slug' | 'brandZh'>>;
}

export function BrandDetailFaq({ profile, models, relatedBrands }: BrandDetailFaqProps) {
  const { t, locale, interpolate } = useTranslation();
  const brand = profile.brandZh;
  const latest = models[0];
  const wifi7 = models.filter((router) => router.wifi_standard === 'WiFi 7').length;
  const wifi6 = models.filter((router) => router.wifi_standard === 'WiFi 6').length;
  const faq = [
    {
      q: interpolate(t('brandDetail.faqModelsQ'), { brand }),
      a: latest
        ? interpolate(t('brandDetail.faqModelsA'), {
            brand,
            count: models.length,
            wifi7,
            wifi6,
            latest: latest.model,
            date: latest.release_date,
          })
        : interpolate(t('brandDetail.faqEmptyA'), { brand }),
    },
    {
      q: interpolate(t('brandDetail.faqPositionQ'), { brand }),
      a: profile.intro[locale],
    },
    {
      q: interpolate(t('brandDetail.faqSpecsQ'), { brand }),
      a: interpolate(t('brandDetail.faqSpecsA'), { brand: profile.brand }),
    },
  ];

  return (
    <>
      <section id="brand-faq" className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
          {interpolate(t('brandDetail.faqTitle'), { brand })}
        </h2>
        <div className="mt-4 divide-y divide-zinc-200 rounded-xl border border-zinc-200/80 bg-white px-4 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {faq.map((item, index) => (
            <details key={item.q} id={`brand-faq-item-${index + 1}`} className="group py-4">
              <summary className="cursor-pointer list-none text-sm font-semibold text-zinc-900 marker:hidden dark:text-white">
                {item.q}
              </summary>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="brand-related" className="mt-10">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
          {t('brandDetail.relatedTitle')}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            id="brand-related-all"
            href="/brands"
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
          >
            {t('brandDetail.allBrands')}
          </Link>
          <Link
            id="brand-related-routers"
            href="/routers"
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
          >
            {t('brandDetail.allRouters')}
          </Link>
          <Link
            id="brand-related-compare"
            href="/compare"
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
          >
            {t('brandDetail.compare')}
          </Link>
          {relatedBrands.map((item) => (
            <Link
              key={item.slug}
              id={`brand-related-similar-${item.slug}`}
              href={`/brands/${item.slug}`}
              className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
            >
              {item.brandZh}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
