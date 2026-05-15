// Filename: app/routers/page.tsx
// Version: v0.7.1

import type { Metadata } from 'next';
import { RoutersContent } from './routers-content';

export const metadata: Metadata = {
  title: '所有路由器',
  description: '浏览完整的路由器数据库，支持按品牌、型号、WiFi标准等条件筛选',
};

export default function RoutersPage() {
  return <RoutersContent />;
}
