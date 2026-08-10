// Filename: app/routers/page.tsx
// Version: v0.13.20

import type { Metadata } from 'next';
import { RoutersContent } from './routers-content';

export const metadata: Metadata = {
  title: '所有路由器 - 路由器硬件参数查询与对比',
  description: '浏览所有支持的路由器，支持按品牌和 WiFi 标准筛选，快速查看路由器参数并进行对比。',
};

export default async function RoutersPage({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  const params = await searchParams;
  const initialBrand = params.brand || null;
  return <RoutersContent initialBrand={initialBrand} />;
}
