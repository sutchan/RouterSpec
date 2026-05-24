// Filename: app/routers/[id]/page.tsx
// Version: v0.8.0

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { RouterDetailContent } from './router-detail-content';
import { ErrorBoundary } from '@/components/error-boundary';

const ROUTER_METADATA: Record<string, { brand: string; model: string; cpu: string; ram: string; wifi_standard: string; wireless_speed: string }> = {
  'tp-link-archer-be900': { brand: 'TP-Link', model: 'Archer BE900', cpu: 'Qualcomm IPQ9570', ram: '2GB DDR4', wifi_standard: 'WiFi 7 BE', wireless_speed: 'BE22000' },
  'asus-rt-be96u': { brand: 'ASUS', model: 'RT-BE96U', cpu: 'Broadcom BCM4916', ram: '2GB DDR4', wifi_standard: 'WiFi 7 BE', wireless_speed: 'BE25000' },
  'netgear-nighthawk-rs700s': { brand: 'Netgear', model: 'Nighthawk RS700S', cpu: 'Broadcom BCM6756', ram: '1GB DDR4', wifi_standard: 'WiFi 7 BE', wireless_speed: 'BE19000' },
  'xiaomi-be3600': { brand: 'Xiaomi', model: 'Mi Router BE3600', cpu: 'Qualcomm IPQ5018', ram: '256MB DDR4', wifi_standard: 'WiFi 7 BE', wireless_speed: 'BE3600' },
  'huawei-be3-pro': { brand: 'Huawei', model: 'Router BE3 Pro', cpu: 'HiSilicon Hi5651L', ram: '512MB', wifi_standard: 'WiFi 7 BE', wireless_speed: 'BE3600' },
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const router = ROUTER_METADATA[id];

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
  
  if (!ROUTER_METADATA[id]) {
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
