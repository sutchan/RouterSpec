// Filename: app/compare/page.tsx
// Version: v0.7.1

import type { Metadata } from 'next';
import { CompareContent } from './compare-content';

export const metadata: Metadata = {
  title: '参数对比',
  description: '路由器参数对比工具，支持多款路由器同屏对比，参数差异一目了然',
};

export default function ComparePage() {
  return <CompareContent />;
}