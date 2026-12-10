// Filename: app/terms/page.tsx
// Version: v0.13.45

import type { Metadata } from 'next';
import { InfoPage } from '@/components/info-page';
import { buildInfoMetadata } from '@/lib/info-page-seo';

export const metadata: Metadata = buildInfoMetadata('terms');

export default function TermsPage() {
  return <InfoPage pageKey="terms" />;
}
