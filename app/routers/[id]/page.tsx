// Filename: app/routers/[id]/page.tsx
// Version: v0.13.25

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getRouterById, routers } from '@/lib/data';
import { localizedAlternates } from '@/lib/site';
import { RouterDetailContent } from './router-detail-content';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const router = getRouterById(id);
  if (!router) {
    return { title: '未找到路由器', robots: { index: false, follow: false } };
  }
  return {
    title: `${router.brand} ${router.model}`,
    description: `${router.brand} ${router.model} 详细参数：${router.cpu}，${router.ram} 内存，${router.wifi_standard} WiFi，无线速率 ${router.wireless_speed}。在 RouterSpec 查看完整规格并与其他路由器对比。`,
    keywords: [router.brand, router.model, router.cpu, router.wifi_standard, '路由器', '参数对比'],
    openGraph: {
      title: `${router.brand} ${router.model} - RouterSpec`,
      description: `查看 ${router.brand} ${router.model} 的详细硬件参数，并与 ${routers.length} 款路由器进行对比。`,
      locale: 'zh_CN',
    },
    alternates: localizedAlternates(`/routers/${id}`),
  };
}

export default async function RouterDetailPage({ params }: PageProps) {
  const { id } = await params;
  const router = getRouterById(id);
  // 未知 id 返回真实 404，而不是 HTTP 200 的空态
  if (!router) notFound();
  return <RouterDetailContent router={router} />;
}
