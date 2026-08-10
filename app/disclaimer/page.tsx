// Filename: app/disclaimer/page.tsx
// Version: v0.13.22

import type { Metadata } from 'next';
import { DisclaimerContent } from './disclaimer-content';

export const metadata: Metadata = {
  title: '免责声明 - 路由器硬件参数查询与对比',
  description: 'RouterSpec 网站免责声明，包括信息准确性、第三方产品、网站使用条款和外部链接说明。',
};

export default function DisclaimerPage() {
  return <DisclaimerContent />;
}
