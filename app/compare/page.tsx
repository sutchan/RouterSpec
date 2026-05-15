// Filename: app/compare/page.tsx
// Version: v0.8.0

import type { Metadata } from 'next';
import { CompareContent } from './compare-content';
import { ErrorBoundary } from '@/components/error-boundary';

export const metadata: Metadata = {
  title: '参数对比',
  description: '路由器参数对比工具，支持多款路由器同屏对比，参数差异一目了然',
};

export default function ComparePage() {
  return (
    <ErrorBoundary
      title="对比页面加载失败"
      description="无法加载对比页面，请刷新页面重试。"
    >
      <CompareContent />
    </ErrorBoundary>
  );
}
