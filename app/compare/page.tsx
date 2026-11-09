// Filename: app/compare/page.tsx
// Version: v0.13.24

import type { Metadata } from 'next';
import { CompareContent } from './compare-content';
import { routers } from '@/lib/data';

export const metadata: Metadata = {
  title: '参数对比 - 路由器硬件参数查询与对比',
  description: '对比多款路由器的硬件参数，包括 CPU、内存、WiFi 标准、无线速率、端口配置等。',
};

// 对比页的完整数据由服务端以 props 下发，不进入客户端 JS Bundle
export default function ComparePage() {
  return <CompareContent routers={routers} />;
}
