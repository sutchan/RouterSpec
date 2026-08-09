// Filename: app/compare/page.tsx
// Version: v0.13.18

import type { Metadata } from 'next';
import { CompareContent } from './compare-content';

export const metadata: Metadata = {
  title: '参数对比 - 路由器硬件参数查询与对比',
  description: '对比多款路由器的硬件参数，包括 CPU、内存、WiFi 标准、无线速率、端口配置等。',
};

export default function ComparePage() {
  return <CompareContent />;
}
