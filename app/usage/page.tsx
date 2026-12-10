// Filename: app/usage/page.tsx
// Version: v0.13.49

import type { Metadata } from 'next';
import { UsageContent } from './usage-content';
import { absoluteUrl } from '@/lib/site';
import { buildPageMetadata } from '@/lib/seo';

const TITLE = '使用说明：路由器查询、筛选与对比指南';
const DESCRIPTION =
  'RouterSpec 使用指南：如何搜索与筛选 187 款路由器、查看 16 行硬件规格、对比最多 4 款机型、分享对比链接、发表评价及调整个性化设置。无需登录，偏好存浏览器、互动存服务端。';

const FAQ_ITEMS = [
  {
    q: '需要注册或登录吗？',
    a: '不需要。RouterSpec 全部功能均可匿名使用；偏好保存在当前浏览器，点赞与评价写入服务端。',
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
    a: '能看到公开的评价内容，但看不到你的匿名标识；分享链接本身只携带机型 ID。',
  },
  {
    q: '设置和对比记录会同步到其他设备吗？',
    a: '设置和对比记录不会跨设备同步；点赞与评价已存服务端，换浏览器后仍可见。',
  },
  {
    q: '参数和图片多久更新一次？',
    a: '随官方资料持续补充，最近一次数据审计为 2026-12-10。如发现错误，可通过 GitHub Issue 反馈，并附上官网页面对应链接。',
  },
];

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${absoluteUrl('/usage')}#webpage`,
      url: absoluteUrl('/usage'),
      name: `${TITLE} | RouterSpec`,
      description: DESCRIPTION,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': `${absoluteUrl('/')}#website` },
      about: { '@id': `${absoluteUrl('/')}#organization` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${absoluteUrl('/usage')}#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${absoluteUrl('/usage')}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: '使用说明', item: absoluteUrl('/usage') },
      ],
    },
  ],
};

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'RouterSpec 使用说明',
    '路由器查询',
    '路由器筛选',
    '路由器对比',
    'WiFi 7 路由器',
    '路由器硬件参数',
    '路由器评价',
  ],
  path: '/usage',
  type: 'article',
  imageAlt: 'RouterSpec 使用说明：路由器查询、筛选与对比指南',
});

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
