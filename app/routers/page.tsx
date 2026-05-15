// Filename: app/routers/page.tsx
// Version: v0.8.0

import type { Metadata } from 'next';
import { RoutersContent } from './routers-content';
import { ErrorBoundary } from '@/components/error-boundary';

export const metadata: Metadata = {
  title: '所有路由器',
  description: '浏览完整的路由器数据库，支持按品牌、型号、WiFi标准等条件筛选',
};

export default function RoutersPage() {
  return (
    <ErrorBoundary
      title="路由器列表加载失败"
      description="无法加载路由器列表，请刷新页面重试。"
    >
      <RoutersContent />
    </ErrorBoundary>
  );
}
