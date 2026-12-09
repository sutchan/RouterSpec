// Filename: app/usage/page.tsx
// Version: v0.13.36

import type { Metadata } from 'next';
import { UsageContent } from './usage-content';
import { absoluteUrl, localizedAlternates } from '@/lib/site';

const TITLE = '使用说明：路由器查询、筛选与对比指南';
const DESCRIPTION =
  'RouterSpec 使用指南：如何搜索与筛选路由器、查看 16 行硬件规格、对比最多 4 款机型、分享对比链接及个性化设置。无需登录，数据保存在本地浏览器。';

const FAQ_ITEMS = [
  {
    q: '需要注册或登录吗？',
    a: '不需要。RouterSpec 全部功能均可匿名使用，偏好只保存在当前浏览器。',
  },
  {
    q: '为什么搜索不到某款路由器？',
    a: '先清空筛选与搜索词，再尝试型号片段或品牌英文名；数据库尚未收录的机型暂无法查询。',
  },
  {
    q: '对比最多能放几款？',
    a: '最多 4 款。达到上限后需要先移除一款，才能继续添加新机型。',
  },
  {
    q: '分享对比链接后，对方能看到我的评价吗？',
    a: '不能。链接只携带机型 ID，评价与昵称仅保存在你的浏览器。',
  },
  {
    q: '设置和对比记录会同步到其他设备吗？',
    a: '不会。当前没有账号体系，数据不会跨设备同步；清除浏览器数据会一并清空。',
  },
  {
    q: '参数和图片多久更新一次？',
    a: '随官方资料持续补充。如发现错误，可通过 GitHub Issue 反馈，并附上官网页面对应链接。',
  },
];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'RouterSpec 使用说明',
    '路由器查询',
    '路由器筛选',
    '路由器对比',
    'WiFi 7 路由器',
    '路由器硬件参数',
  ],
  robots: { index: true, follow: true },
  alternates: localizedAlternates('/usage'),
  openGraph: {
    type: 'article',
    locale: 'zh_CN',
    url: absoluteUrl('/usage'),
    siteName: 'RouterSpec',
    title: `${TITLE} | RouterSpec`,
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1280,
        height: 640,
        alt: 'RouterSpec 使用说明：路由器查询、筛选与对比指南',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | RouterSpec`,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
};

export default function UsagePage() {
  return (
    <>
      <script
        id="usage-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(FAQ_SCHEMA).replace(/</g, '\\u003c'),
        }}
      />
      <UsageContent />
    </>
  );
}
