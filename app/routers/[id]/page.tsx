// Filename: app/routers/[id]/page.tsx
// Version: v0.13.16

import type { Metadata } from 'next';
import { routers } from '@/lib/data';
import { RouterDetailContent } from './router-detail-content';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const router = routers.find((r) => r.id === id);

  if (!router) {
    return {
      title: 'Router Not Found',
      description: 'The requested router could not be found.',
    };
  }

  return {
    title: `${router.brand} ${router.model}`,
    description: `${router.brand} ${router.model} 详细参数：${router.cpu}，${router.ram} 内存，${router.wifi_standard} WiFi，无线速率 ${router.wireless_speed}。在 RouterSpec 查看完整规格并与其他路由器对比。`,
    keywords: [router.brand, router.model, router.cpu, router.wifi_standard, '路由器', '参数对比'],
    openGraph: {
      title: `${router.brand} ${router.model} - RouterSpec`,
      description: `查看 ${router.brand} ${router.model} 的详细硬件参数，并与 100+ 款路由器进行对比。`,
      images: [
        {
          url: '/images/og-image.png',
          width: 1200,
          height: 630,
          alt: `${router.brand} ${router.model}`,
        },
      ],
    },
  };
}

export default async function RouterDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <RouterDetailContent routerId={id} />;
}
