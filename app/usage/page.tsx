// Filename: app/usage/page.tsx
// Version: v0.13.29

import type { Metadata } from 'next';
import { UsageContent } from './usage-content';

export const metadata: Metadata = {
  title: '使用说明 - 路由器硬件参数查询与对比',
  description:
    '了解如何使用 RouterSpec 进行路由器查询和对比，包括浏览列表、添加对比、查看对比结果等功能。',
};

export default function UsagePage() {
  return <UsageContent />;
}
