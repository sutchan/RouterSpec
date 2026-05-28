// Filename: app/usage/page.tsx
// Version: v0.8.0

import type { Metadata } from 'next';
import { UsageContent } from './usage-content';

export const metadata: Metadata = {
  title: '使用说明',
  description: 'RouterSpec 使用指南，了解如何查询和对比路由器参数',
};

export default function UsagePage() {
  return <UsageContent />;
}