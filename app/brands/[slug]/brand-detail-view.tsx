// Filename: app/brands/[slug]/brand-detail-view.tsx
// Version: v0.13.56

'use client';

import { useTranslation } from '@/context/translation-context';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { BrandDetailHero } from './brand-detail-hero';
import { BrandDetailModels } from './brand-detail-models';
import { BrandDetailFaq } from './brand-detail-faq';
import type { BrandProfile } from '@/lib/brand-profile-types';
import type { RouterSummary } from '@/lib/types/router-summary';

interface BrandDetailViewProps {
  profile: BrandProfile;
  models: RouterSummary[];
  relatedBrands: Array<Pick<BrandProfile, 'slug' | 'brandZh'>>;
}

export function BrandDetailView({ profile, models, relatedBrands }: BrandDetailViewProps) {
  const { t } = useTranslation();

  return (
    <div id="brand-detail-page" className="page-container py-8 sm:py-10">
      <PageBreadcrumb
        id="brand-detail-breadcrumb"
        items={[
          { label: t('nav.home'), href: '/' },
          { label: t('nav.brands'), href: '/brands' },
          { label: profile.brandZh },
        ]}
      />
      <BrandDetailHero profile={profile} models={models} />
      <BrandDetailModels profile={profile} models={models} />
      <BrandDetailFaq profile={profile} models={models} relatedBrands={relatedBrands} />
    </div>
  );
}
