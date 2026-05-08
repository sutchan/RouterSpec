// Filename: app/routers/[id]/page.tsx
// Version: v0.7.1

'use client';

import { use } from 'react';
import type { Metadata } from 'next';
import { routers } from '@/lib/data';
import { SpecTable } from '@/components/spec-table';
import { Reviews } from '@/components/reviews';
import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, Share2, ExternalLink, Wifi } from 'lucide-react';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const router = routers.find((r) => r.id === id);

  if (!router) {
    return {
      title: 'Router Not Found',
      description: 'The requested router could not be found.',
    };
  }

  return {
    title: `${router.brand} ${router.model}`,
    description: `${router.brand} ${router.model} 详细参数：${router.cpu}，${router.ram} 内存，${router.wifi_standard} WiFi，无线速率 ${router.wireless_speed}。在 RouterSpec 查看完整规格并与其他路由器对比。`,
    keywords: [router.brand, router.model, router.cpu, router.wifi_standard, '路由器', '参数对比'],
    openGraph: {
      title: `${router.brand} ${router.model} - RouterSpec`,
      description: `查看 ${router.brand} ${router.model} 的详细硬件参数，并与 100+ 款路由器进行对比。`,
      images: ['/og-image.png'],
    },
  };
}

export default function RouterDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = routers.find((r) => r.id === id);

  if (!router) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="mb-6 rounded-full bg-zinc-900 p-6">
          <Wifi className="h-12 w-12 text-zinc-500" />
        </div>
        <h2 className="mb-2 text-2xl font-bold text-white">Router Not Found</h2>
        <Link href="/routers" className="mt-4 text-emerald-500 hover:underline">
          Back to List
        </Link>
      </div>
    );
  }

  return <RouterDetailContent router={router} />;
}

function RouterDetailContent({ router }: { router: typeof routers[number] }) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <Link href="/routers" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white">
        <ArrowLeft className="h-4 w-4" /> {t('detail.backToList')}
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 flex items-center justify-center">
          <Wifi className="h-32 w-32 text-zinc-700" />
        </div>

        <div className="flex flex-col justify-center space-y-6">
          <div>
            <span className="mb-2 inline-block rounded-full border border-zinc-700 bg-zinc-800/50 px-3 py-1 text-sm font-medium text-zinc-400">
              {router.brand}
            </span>
            <h1 className="text-4xl font-bold text-white">{router.model}</h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
              {router.wifi_standard}
            </span>
            <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
              {router.wireless_speed}
            </span>
            <span className="rounded-full bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-400">
              {router.price_range}
            </span>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-zinc-400">
              <span className="w-20 font-medium text-zinc-500">CPU</span>
              <span className="font-mono text-white">{router.cpu}</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-400">
              <span className="w-20 font-medium text-zinc-500">RAM</span>
              <span className="font-mono text-white">{router.ram}</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-400">
              <span className="w-20 font-medium text-zinc-500">Flash</span>
              <span className="font-mono text-white">{router.flash}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigator.share?.({ title: `${router.brand} ${router.model}`, url: window.location.href })}
              className="flex items-center gap-2 rounded-full bg-zinc-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
            >
              <Share2 className="h-4 w-4" />
              {t('detail.share')}
            </button>
            <Link
              href="/compare"
              className="flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
            >
              {t('card.addToCompare')}
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="border-b border-zinc-800 pb-2 text-2xl font-bold text-white">
          {t('detail.specs')}
        </h2>
        <SpecTable router={router} />
      </section>

      <section className="space-y-4">
        <h2 className="border-b border-zinc-800 pb-2 text-2xl font-bold text-white">
          {t('detail.reviews')}
        </h2>
        <Reviews routerId={router.id} />
      </section>
    </div>
  );
}
