// Filename: app/routers/[id]/page.tsx
// Version: v0.6.0

'use client';

import { use } from 'react';
import { routers } from '@/lib/data';
import { SpecTable } from '@/components/spec-table';
import { Reviews } from '@/components/reviews';
import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { ArrowLeft, Share2, ExternalLink, Wifi } from 'lucide-react';

export default function RouterDetailPage({ params }: { params: Promise<{ id: string }> }) {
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
            <div className="mb-2 flex items-center gap-3">
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-400 ring-1 ring-inset ring-emerald-500/20">
                {router.brand}
              </span>
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-sm font-medium text-zinc-300">
                {router.wifi_standard}
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white">{router.model}</h1>
            <p className="mt-2 text-xl text-zinc-400">{router.price_range}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 rounded-xl bg-zinc-900/50 p-4">
            <div>
              <div className="text-xs text-zinc-500">CPU</div>
              <div className="font-mono text-sm font-medium text-zinc-200">{router.cpu.split('(')[0]}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">RAM</div>
              <div className="font-mono text-sm font-medium text-zinc-200">{router.ram}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">Flash</div>
              <div className="font-mono text-sm font-medium text-zinc-200">{router.flash}</div>
            </div>
            <div>
              <div className="text-xs text-zinc-500">{t('spec.releaseYear')}</div>
              <div className="font-mono text-sm font-medium text-zinc-200">{router.release_date}</div>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 font-medium text-white transition-hover hover:bg-emerald-500">
              <ExternalLink className="h-4 w-4" /> {t('detail.buyNow')}
            </button>
            <button className="flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-zinc-300 transition-hover hover:bg-zinc-700 hover:text-white">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-bold text-white">{t('detail.specs')}</h2>
          <SpecTable router={router} />
        </div>
        <div className="lg:col-span-1">
          <Reviews routerId={router.id} />
        </div>
      </div>
    </div>
  );
}
