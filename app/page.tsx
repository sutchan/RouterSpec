// Filename: app/page.tsx
// Version: v0.6.0

'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { routers } from '@/lib/data';
import { RouterCard } from '@/components/router-card';
import { ShareButton } from '@/components/share-button';
import { Search, ArrowRight, Cpu, Wifi, Zap } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

export default function Home() {
  const { t } = useTranslation();
  const featuredRouters = routers.slice(0, 4);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 px-6 py-24 text-center shadow-2xl sm:px-12 md:py-32">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"></div>

        <div className="relative z-10 mx-auto max-w-3xl space-y-8">
          <h1 className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl md:text-7xl">
            {t('hero.title')}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-zinc-400 sm:text-xl">
            {t('hero.subtitle')}
          </p>

          <div className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
            <Link
              href="/routers"
              className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-8 py-3.5 font-bold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/25"
            >
              <Search className="h-5 w-5" />
              {t('hero.browse')}
            </Link>
            <Link
              href="/compare"
              className="flex items-center justify-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-8 py-3.5 font-bold text-white backdrop-blur-sm transition-all hover:bg-zinc-800 hover:text-emerald-400"
            >
              {t('hero.startCompare')}
            </Link>
          </div>
          <div className="mx-auto flex justify-center">
            <ShareButton />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid gap-8 md:grid-cols-3">
        <FeatureCard
          icon={<Cpu className="h-8 w-8 text-emerald-400" />}
          title={t('feature.hardware.title')}
          description={t('feature.hardware.desc')}
        />
        <FeatureCard
          icon={<Wifi className="h-8 w-8 text-blue-400" />}
          title={t('feature.wireless.title')}
          description={t('feature.wireless.desc')}
        />
        <FeatureCard
          icon={<Zap className="h-8 w-8 text-yellow-400" />}
          title={t('feature.compare.title')}
          description={t('feature.compare.desc')}
        />
      </section>

      {/* Featured Routers */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white">{t('featured.title')}</h2>
            <p className="mt-2 text-zinc-400">{t('featured.subtitle')}</p>
          </div>
          <Link
            href="/routers"
            className="group flex items-center gap-1 text-sm font-medium text-emerald-500 hover:text-emerald-400"
          >
            {t('featured.viewAll')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredRouters.map((router) => (
            <RouterCard key={router.id} router={router} />
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition-colors hover:border-zinc-700 hover:bg-zinc-900">
      <div className="mb-4 inline-flex rounded-xl bg-zinc-950 p-3 shadow-inner">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
      <p className="text-zinc-400">{description}</p>
    </div>
  );
}
