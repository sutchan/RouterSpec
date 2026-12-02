// Filename: app/routers/page.tsx
// Version: v0.13.29

import type { Metadata } from 'next';
import { RoutersContent } from './routers-content';
import { brands } from '@/lib/summaries';

export const metadata: Metadata = {
  title: '所有路由器 - 路由器硬件参数查询与对比',
  description: '浏览所有支持的路由器，支持按品牌和 WiFi 标准筛选，快速查看路由器参数并进行对比。',
};

export default async function RoutersPage({
  searchParams,
}: {
  searchParams: Promise<{ brand?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = Array.isArray(params.brand) ? params.brand[0] : params.brand;
  // URL 参数白名单校验：非法品牌一律回退为「全部」
  const initialBrand = raw && brands.includes(raw) ? raw : null;
  return <RoutersContent initialBrand={initialBrand} />;
}
