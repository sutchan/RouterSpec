// Filename: app/compare/page.tsx
// Version: v0.13.55

import type { Metadata } from 'next';
import { CompareContent } from './compare-content';
import { routers } from '@/lib/data';
import { buildPageMetadata } from '@/lib/seo';
import { getRouterDisplayName } from '@/lib/router-name';
import { WebPageJsonLd } from '@/components/json-ld';

const ROUTER_COUNT = routers.length;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ ids?: string | string[] }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const raw = Array.isArray(params.ids) ? params.ids[0] : params.ids;
  const ids = raw ? raw.split(',').filter(Boolean).slice(0, 4) : [];
  const selected = ids
    .map((id) => routers.find((router) => router.id === id))
    .filter((router): router is (typeof routers)[number] => router !== undefined);
  const hasSelection = ids.length > 0;

  const title = hasSelection
    ? `${selected.map((router) => getRouterDisplayName(router, 'zh')).join(' vs ')} 参数对比`
    : '路由器参数对比工具：最多 4 款同屏对比 CPU、端口与无线规格';

  return buildPageMetadata({
    title,
    description: hasSelection
      ? `并排对比 ${selected.length} 款路由器的 CPU、内存、无线标准、速率、端口与参考价；差异项高亮显示，可继续添加机型或分享对比链接。`
      : `在 RouterSpec 选择最多 4 款路由器，同屏对比 CPU、内存、WiFi 标准、无线速率、2.5G/10G 端口与参考价。差异项高亮，支持分享对比链接。`,
    keywords: [
      '路由器对比',
      '路由器参数对比',
      '路由器同屏对比',
      `${ROUTER_COUNT} 款路由器`,
      'WiFi 7 路由器对比',
      '路由器选购',
    ],
    path: '/compare',
    // 用户组合属于薄内容，保留工具页索引，但不让组合参数进入搜索结果
    noindex: hasSelection,
    socialTitle: hasSelection ? `${selected.length} 款路由器参数对比 | RouterSpec` : undefined,
    imageAlt: 'RouterSpec 路由器参数对比工具',
  });
}

// 对比页的完整数据由服务端以 props 下发，不进入客户端 JS Bundle
export default function ComparePage() {
  return (
    <>
      <WebPageJsonLd
        name="路由器参数对比工具"
        description={`在 RouterSpec 选择最多 4 款路由器，同屏对比 CPU、内存、WiFi 标准、无线速率、端口与参考价，覆盖 ${ROUTER_COUNT} 款机型。`}
        path="/compare"
        type="WebPage"
        breadcrumbs={[
          { name: '首页', path: '/' },
          { name: '参数对比', path: '/compare' },
        ]}
        dateModified="2026-12-10"
      />
      <CompareContent routers={routers} />
    </>
  );
}
