// Filename: app/disclaimer/page.tsx
// Version: v0.13.49

import type { Metadata } from 'next';
import { DisclaimerContent } from './disclaimer-content';
import { buildPageMetadata } from '@/lib/seo';
import { WebPageJsonLd } from '@/components/json-ld';

export const metadata: Metadata = buildPageMetadata({
  title: '免责声明：路由器参数准确性、第三方产品与外部链接',
  description:
    'RouterSpec 免责声明：参数与价格仅供参考，购买前请以品牌官网为准；机型图与商标归各自权利人所有，外链内容由第三方站点负责。',
  keywords: ['RouterSpec 免责声明', '路由器参数准确性', '第三方商标', '外部链接', 'MIT 许可'],
  path: '/disclaimer',
  imageAlt: 'RouterSpec 免责声明',
});

export default function DisclaimerPage() {
  return (
    <>
      <WebPageJsonLd
        name="免责声明"
        description="RouterSpec 参数与价格仅供参考，购买前请以品牌官网为准；机型图与商标归各自权利人所有。"
        path="/disclaimer"
        breadcrumbs={[
          { name: '首页', path: '/' },
          { name: '免责声明', path: '/disclaimer' },
        ]}
      />
      <DisclaimerContent />
    </>
  );
}
