// Filename: app/routers/[id]/page.tsx
// Version: v0.8.0

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RouterDetailContent } from './router-detail-content';
import { ErrorBoundary } from '@/components/error-boundary';
import { getRouters } from '@/lib/data';
import type { RouterSpec } from '@/lib/types/router';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const routers = await getRouters();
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
          url: '/images/og-image.svg',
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
  const routers = await getRouters();
  const routerExists = routers.some((r: RouterSpec) => r.id === id);
  
  if (!routerExists) {
    notFound();
  }
  
  return (
    <ErrorBoundary
      title="路由器详情加载失败"
      description="无法加载路由器详情，请刷新页面重试。"
    >
      <RouterDetailContent routerId={id} />
    </ErrorBoundary>
  );
}
