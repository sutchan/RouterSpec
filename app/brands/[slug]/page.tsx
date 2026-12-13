// Filename: app/brands/[slug]/page.tsx
// Version: v0.13.56

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BRAND_PROFILES, getBrandProfile } from '@/lib/brand-profiles';
import { BrandDetailView } from './brand-detail-view';
import { buildBrandMetadata, buildBrandSchema, getBrandModels } from './brand-detail-data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BRAND_PROFILES.map((profile) => ({ slug: profile.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = getBrandProfile(slug);
  if (!profile) {
    return { title: '未找到品牌', robots: { index: false, follow: false } };
  }
  return buildBrandMetadata(profile, getBrandModels(profile.brand));
}

export default async function BrandDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const profile = getBrandProfile(slug);
  if (!profile) notFound();

  const models = getBrandModels(profile.brand);
  const schema = buildBrandSchema(profile, models);
  const relatedBrands = BRAND_PROFILES.filter((item) => item.slug !== profile.slug).slice(0, 4);

  return (
    <>
      <script
        id={`brand-jsonld-${profile.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <BrandDetailView profile={profile} models={models} relatedBrands={relatedBrands} />
    </>
  );
}
