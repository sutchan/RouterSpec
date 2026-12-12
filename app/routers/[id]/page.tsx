// Filename: app/routers/[id]/page.tsx
// Version: v0.13.55

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getRouterById, routers } from '@/lib/data';
import { getRouterImage, hasRouterImage } from '@/lib/router-images';
import { ProductJsonLd } from '@/components/json-ld';
import { buildPageMetadata } from '@/lib/seo';
import { getRouterDescriptor, getRouterDisplayName } from '@/lib/router-name';
import { RouterDetailContent } from './router-detail-content';

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

// 数据完全静态：构建期预渲染全部机型详情，避免线上每次请求重复渲染 RSC
export function generateStaticParams() {
  return routers.map((router) => ({ id: router.id }));
}

// 未登记 id 直接走 404，不按需生成未知页面
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const router = getRouterById(id);
  if (!router) {
    return { title: '未找到路由器', robots: { index: false, follow: false } };
  }
  const modelImage = hasRouterImage(router.id)
    ? getRouterImage(router.id, router.brand)
    : undefined;
  const displayName = getRouterDisplayName(router, 'zh');
  const descriptor = getRouterDescriptor(router, 'zh');
  const imageAlt = `${displayName}（${descriptor}）产品图`;
  const year = router.release_date.slice(0, 4);

  return buildPageMetadata({
    title: `${displayName} ${descriptor} 参数、端口与价格`,
    description: `${displayName}（${year} 年，${descriptor}）硬件参数：${router.cpu}，${router.ram} 内存，${router.wifi_standard}，无线速率 ${router.wireless_speed}，端口 ${router.ports}，参考价 ${router.price_range}。在 RouterSpec 查看完整规格并与其他路由器对比。`,
    keywords: [
      router.brand,
      router.model,
      displayName,
      `${router.model} 参数`,
      `${displayName} 参数`,
      descriptor,
      router.cpu,
      router.wifi_standard,
      '路由器参数',
    ],
    path: `/routers/${router.id}`,
    image: modelImage,
    imageAlt,
    imageWidth: modelImage ? 900 : undefined,
    imageHeight: modelImage ? 900 : undefined,
    socialTitle: `${displayName} ${descriptor} 参数与对比 | RouterSpec`,
  });
}

export default async function RouterDetailPage({ params }: PageProps) {
  const { id } = await params;
  const router = getRouterById(id);
  // 未知 id 返回真实 404，而不是 HTTP 200 的空态
  if (!router) notFound();
  return (
    <>
      <ProductJsonLd router={router} />
      <RouterDetailContent router={router} />
    </>
  );
}
