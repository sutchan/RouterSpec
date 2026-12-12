// Filename: app/brands/[slug]/page.tsx
// Version: v0.13.55

import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Layers, Radar, Zap } from 'lucide-react';
import { BRAND_PROFILES, getBrandProfile } from '@/lib/brand-profiles';
import { routerSummaries } from '@/lib/summaries';
import { absoluteUrl } from '@/lib/site';
import { buildPageMetadata } from '@/lib/seo';
import { getRouterDisplayName } from '@/lib/router-name';
import { getBrandLogo } from '@/lib/brand-logos';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { RouterCard } from '@/components/router-card';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const ORIGIN_LABELS: Record<string, string> = {
  cn: '中国大陆',
  tw: '中国台湾',
  hk: '中国香港',
  us: '美国',
  lv: '拉脱维亚',
  de: '德国',
  jp: '日本',
  kr: '韩国',
};

export function generateStaticParams() {
  return BRAND_PROFILES.map((profile) => ({ slug: profile.slug }));
}

export const dynamicParams = false;

function getModels(brand: string) {
  return routerSummaries
    .filter((router) => router.brand === brand)
    .sort((a, b) => b.release_date.localeCompare(a.release_date));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = getBrandProfile(slug);
  if (!profile) {
    return { title: '未找到品牌', robots: { index: false, follow: false } };
  }
  const models = getModels(profile.brand);
  const wifi7 = models.filter((router) => router.wifi_standard === 'WiFi 7').length;
  const title =
    models.length > 0
      ? `${profile.brandZh}（${profile.brand}）路由器大全：${models.length} 款机型参数与对比`
      : `${profile.brandZh}（${profile.brand}）路由器品牌介绍：定位、历史与官网`;
  const description =
    models.length > 0
      ? `${profile.brandZh}路由器在 RouterSpec 收录 ${models.length} 款，其中 ${wifi7} 款 WiFi 7；最新为 ${models[0].model}。查看品牌定位、成立年份、代表机型与完整硬件参数，并进入同屏对比。`
      : `${profile.brandZh}（${profile.brand}）品牌档案：${profile.intro.zh}${profile.founded ? ` 成立于 ${profile.founded} 年。` : ''}总部位于${ORIGIN_LABELS[profile.origin] ?? profile.origin}；当前暂无在库机型。`;

  return buildPageMetadata({
    title,
    description,
    keywords: [
      profile.brand,
      profile.brandZh,
      `${profile.brandZh}路由器`,
      `${profile.brand} 路由器`,
      `${profile.brand} 路由器参数`,
      models[0]?.model ?? '路由器品牌',
      '路由器对比',
    ],
    path: `/brands/${profile.slug}`,
    noindex: false,
    imageAlt: `${profile.brandZh}路由器品牌与机型`,
  });
}

export default async function BrandDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const profile = getBrandProfile(slug);
  if (!profile) notFound();

  const models = getModels(profile.brand);
  const wifi7 = models.filter((router) => router.wifi_standard === 'WiFi 7').length;
  const wifi6 = models.filter((router) => router.wifi_standard === 'WiFi 6').length;
  const logo = getBrandLogo(profile.slug);
  const origin = ORIGIN_LABELS[profile.origin] ?? profile.origin;
  const latestYear = models[0]?.release_date.slice(0, 4) ?? '暂无';
  const heading =
    models.length > 0 ? `${profile.brandZh}路由器大全` : `${profile.brandZh}路由器品牌档案`;
  const faq = [
    {
      q: `${profile.brandZh}有哪些路由器在库？`,
      a:
        models.length > 0
          ? `RouterSpec 当前收录 ${profile.brandZh} ${models.length} 款路由器，其中 WiFi 7 ${wifi7} 款、WiFi 6 ${wifi6} 款，最新机型为 ${models[0].model}（${models[0].release_date}）。`
          : `RouterSpec 目前尚未收录 ${profile.brandZh} 的在库机型，品牌档案仅用于介绍品牌定位与官方渠道。`,
    },
    {
      q: `${profile.brandZh}路由器的品牌定位是什么？`,
      a: profile.intro.zh,
    },
    {
      q: `${profile.brandZh}路由器的参数如何核对？`,
      a: `参数优先取自 ${profile.brand} 官网与官方规格页，价格区间为发布时参考值；购买前请以官网最新信息为准。`,
    },
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${absoluteUrl(`/brands/${profile.slug}`)}#webpage`,
        url: absoluteUrl(`/brands/${profile.slug}`),
        name: `${profile.brandZh}（${profile.brand}）路由器`,
        description: profile.intro.zh,
        inLanguage: 'zh-CN',
        isPartOf: { '@id': `${absoluteUrl('/')}#website` },
        about: {
          '@type': 'Brand',
          '@id': `${absoluteUrl(`/brands/${profile.slug}`)}#brand`,
          name: profile.brand,
          alternateName: profile.brandZh,
          description: profile.intro.zh,
          ...(profile.founded ? { foundingDate: String(profile.founded) } : {}),
          url: profile.website,
        },
        mainEntity:
          models.length > 0
            ? {
                '@type': 'ItemList',
                numberOfItems: models.length,
                itemListElement: models.slice(0, 30).map((router, index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name: getRouterDisplayName(router, 'zh'),
                  url: absoluteUrl(`/routers/${router.id}`),
                })),
              }
            : undefined,
        dateModified: '2026-12-10',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${absoluteUrl(`/brands/${profile.slug}`)}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: '品牌库', item: absoluteUrl('/brands') },
          {
            '@type': 'ListItem',
            position: 3,
            name: profile.brandZh,
            item: absoluteUrl(`/brands/${profile.slug}`),
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${absoluteUrl(`/brands/${profile.slug}`)}#faq`,
        mainEntity: faq.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };

  return (
    <div id="brand-detail-page" className="page-container py-8 sm:py-10">
      <script
        id={`brand-jsonld-${profile.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <PageBreadcrumb
        id="brand-detail-breadcrumb"
        items={[
          { label: '首页', href: '/' },
          { label: '品牌库', href: '/brands' },
          { label: profile.brandZh },
        ]}
      />

      <header id="brand-detail-hero" className="max-w-3xl">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white p-2 dark:border-zinc-800 dark:bg-zinc-900">
            {logo ? (
              // 品牌 logo 为本地静态资源，固定尺寸避免布局抖动
              <Image
                src={logo}
                alt={`${profile.brandZh} 品牌标志`}
                width={64}
                height={64}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-lg font-extrabold text-zinc-700 dark:text-zinc-200">
                {profile.brand.slice(0, 2)}
              </span>
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                路由器品牌 · {profile.brand}
              </span>
            </div>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              {heading}
            </h1>
          </div>
        </div>
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
          {models.length > 0
            ? `RouterSpec 收录 ${profile.brandZh} ${models.length} 款路由器，覆盖 ${wifi7} 款 WiFi 7 与 ${wifi6} 款 WiFi 6。可按发布时间查看机型，逐台核对 CPU、内存、端口与参考价。`
            : `${profile.brandZh} 当前暂无在库机型。本页保留品牌定位、成立年份与官方渠道，便于后续补录与检索。`}
        </p>
      </header>

      <section
        id="brand-detail-stats"
        className="mt-6 grid grid-cols-2 gap-3 sm:max-w-2xl sm:grid-cols-4"
        aria-label="品牌数据概览"
      >
        {[
          { label: '在库机型', value: models.length, Icon: Layers },
          { label: 'WiFi 7', value: wifi7, Icon: Zap },
          { label: '最新发布', value: latestYear, Icon: Radar },
          { label: '成立年份', value: profile.founded ?? '待考', Icon: Radar },
        ].map(({ label, value, Icon }) => (
          <div
            key={label}
            className="rounded-xl border border-zinc-200/80 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <Icon className="h-4 w-4 text-brand-500" aria-hidden="true" />
            <div className="mt-1.5 text-xl font-extrabold tabular-nums text-zinc-900 dark:text-white">
              {value}
            </div>
            <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">{label}</div>
          </div>
        ))}
      </section>

      <section id="brand-profile" className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">品牌定位与背景</h2>
        <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
          {profile.intro.zh}
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
          <div className="rounded-lg bg-zinc-100/70 p-3 dark:bg-zinc-900/60">
            <dt className="text-xs text-zinc-500 dark:text-zinc-400">总部</dt>
            <dd className="mt-1 font-semibold text-zinc-900 dark:text-white">{origin}</dd>
          </div>
          <div className="rounded-lg bg-zinc-100/70 p-3 dark:bg-zinc-900/60">
            <dt className="text-xs text-zinc-500 dark:text-zinc-400">成立</dt>
            <dd className="mt-1 font-semibold tabular-nums text-zinc-900 dark:text-white">
              {profile.founded ?? '待考'}
            </dd>
          </div>
          <div className="rounded-lg bg-zinc-100/70 p-3 dark:bg-zinc-900/60">
            <dt className="text-xs text-zinc-500 dark:text-zinc-400">官网</dt>
            <dd className="mt-1 truncate font-semibold">
              <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 dark:text-brand-400"
              >
                访问官网 <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div className="rounded-lg bg-zinc-100/70 p-3 dark:bg-zinc-900/60">
            <dt className="text-xs text-zinc-500 dark:text-zinc-400">数据规模</dt>
            <dd className="mt-1 font-semibold tabular-nums text-zinc-900 dark:text-white">
              {models.length} 款
            </dd>
          </div>
        </dl>
      </section>

      {models.length > 0 && (
        <section id="brand-models" className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                {profile.brandZh}路由器机型
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                按发布时间从新到旧排列，共 {models.length} 款；点击卡片查看完整规格。
              </p>
            </div>
            <Link
              href={`/routers?brand=${encodeURIComponent(profile.brand)}`}
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
            >
              在筛选器中查看 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {models.map((router) => (
              <RouterCard key={router.id} router={router} />
            ))}
          </div>
        </section>
      )}

      <section id="brand-faq" className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
          {profile.brandZh}路由器常见问题
        </h2>
        <div className="mt-4 divide-y divide-zinc-200 rounded-xl border border-zinc-200/80 bg-white px-4 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
          {faq.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="cursor-pointer list-none text-sm font-semibold text-zinc-900 marker:hidden dark:text-white">
                {item.q}
              </summary>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="brand-related" className="mt-10">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">继续浏览</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/brands"
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
          >
            全部品牌
          </Link>
          <Link
            href="/routers"
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
          >
            路由器大全
          </Link>
          <Link
            href="/compare"
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
          >
            参数对比
          </Link>
          {BRAND_PROFILES.filter((item) => item.slug !== profile.slug)
            .slice(0, 4)
            .map((item) => (
              <Link
                key={item.slug}
                href={`/brands/${item.slug}`}
                className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:border-brand-300 dark:border-zinc-700 dark:text-zinc-300"
              >
                {item.brandZh}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
