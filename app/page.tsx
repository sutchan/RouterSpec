// Filename: app/page.tsx
// Version: v0.13.9

'use client';

import Link from 'next/link';
import { useMemo, type ReactNode } from 'react';
import { routers, brands } from '@/lib/data';
import { RouterCard } from '@/components/router-card';
import { ShareButton } from '@/components/share-button';
import { ArrowRight, Cpu, Zap, Shield } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

export default function Home() {
  const { t, interpolate } = useTranslation();
  const featuredRouters = routers.slice(0, 4);

  // 品牌展示区：派生品牌信息（英文、中文名、主图、数量）
  const brandShowcase = useMemo(() => {
    const map = new Map<string, { brand: string; brandZh: string; count: number }>();
    for (const r of routers) {
      const entry = map.get(r.brand) || { brand: r.brand, brandZh: r.brand_zh, count: 0 };
      entry.count += 1;
      map.set(r.brand, entry);
    }
    return Array.from(map.values()).map((b) => ({
      ...b,
      image: `/images/routers/${b.brand.toLowerCase()}.svg`,
      href: `/routers?brand=${encodeURIComponent(b.brand)}`,
    }));
  }, []);

  return (
    <div id="home-page" className="space-y-0">
      {/* Hero Section - Full-width, minimal, Apple-style */}
      <section id="hero-section" className="relative overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50 via-white to-brand-50/30 dark:from-zinc-900 dark:via-zinc-950 dark:to-brand-950/10" />
        {/* Dot pattern watermark */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle, #059669 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        {/* Brand gradient rings */}
        <div className="absolute right-12 top-12 hidden h-64 w-64 rounded-full border-[6px] border-brand-400/20 dark:border-brand-400/10 sm:block sm:h-80 sm:w-80" />
        <div className="absolute right-20 top-20 hidden h-48 w-48 rounded-full border-[4px] border-brand-500/15 dark:border-brand-500/8 sm:block sm:h-60 sm:w-60" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full border-[8px] border-brand-300/10 dark:border-brand-300/5" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="animate-slide-up stagger-1 mb-8 inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
              <Zap className="h-4 w-4" />
              {interpolate(t('hero.badge'), { count: routers.length, brands: brands.length })}
            </div>

            {/* Hero Title */}
            <h1 className="animate-slide-up stagger-2 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1]">
              {t('hero.title')}
            </h1>

            {/* Subtitle */}
            <p className="animate-slide-up stagger-3 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-500 sm:text-lg lg:text-xl">
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="animate-slide-up stagger-4 mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/routers"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 active:scale-[0.98] sm:w-auto"
              >
                {t('hero.browse')}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/compare"
                className="w-full rounded-full border border-zinc-200 bg-white px-8 py-3.5 text-base font-semibold text-zinc-700 transition-all hover:bg-zinc-50 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:bg-zinc-800 sm:w-auto"
              >
                {t('hero.startCompare')}
              </Link>
            </div>

            {/* Share Button */}
            <div className="animate-slide-up stagger-5 mt-6 flex justify-center">
              <ShareButton />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="bg-white py-12 dark:bg-zinc-950 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 md:grid-cols-4">
            <StatCard value={String(routers.length)} label={interpolate(t('stats.routers'), { count: routers.length })} />
            <StatCard value={String(brands.length)} label={t('stats.brands')} />
            <StatCard value="50+" label={t('stats.params')} />
            <StatCard value="24/7" label={t('stats.online')} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features-section" className="bg-zinc-50 py-16 dark:bg-zinc-950/50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-12 text-center sm:mb-16">
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl lg:text-4xl">
              {t('whyChoose.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
              {t('whyChoose.subtitle')}
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
            <FeatureCard
              icon={<Cpu className="h-7 w-7 sm:h-10 sm:w-10 text-brand-600 dark:text-brand-400" />}
              iconBg="bg-brand-100 dark:bg-brand-900/30"
              title={t('feature.hardware.title')}
              description={t('feature.hardware.desc')}
            />
            <FeatureCard
              icon={<Zap className="h-7 w-7 sm:h-10 sm:w-10 text-blue-600 dark:text-blue-400" />}
              iconBg="bg-blue-100 dark:bg-blue-900/30"
              title={t('feature.wireless.title')}
              description={t('feature.wireless.desc')}
            />
            <FeatureCard
              icon={<Shield className="h-7 w-7 sm:h-10 sm:w-10 text-purple-600 dark:text-purple-400" />}
              iconBg="bg-purple-100 dark:bg-purple-900/30"
              title={t('feature.compare.title')}
              description={t('feature.compare.desc')}
            />
          </div>
        </div>
      </section>

      {/* Brand Showcase Section */}
      <section id="brand-showcase-section" className="bg-zinc-50 py-16 dark:bg-zinc-950/50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                {t('home.brandShowcase.title')}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                {t('home.brandShowcase.subtitle')}
              </p>
            </div>
            <Link
              href="/routers"
              className="group flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-500 dark:text-brand-400"
            >
              {t('home.brandShowcase.viewAll')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Brand Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {brandShowcase.map((b) => (
              <Link
                key={b.brand}
                href={b.href}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-center transition-all duration-300 hover:border-brand-500/40 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-brand-500/40 sm:p-6"
              >
                <div className="flex h-16 w-full items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800/60 sm:h-20">
                  <img
                    src={b.image}
                    alt={b.brandZh}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-zinc-900 dark:text-white sm:text-base">{b.brandZh}</div>
                  <div className="text-xs text-zinc-400">{b.brand}</div>
                  <div className="mt-1 text-xs font-medium text-brand-600 dark:text-brand-400">
                    {b.count} 款
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Routers Section */}
      <section id="featured-routers-section" className="bg-white py-16 dark:bg-zinc-950 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
                {t('featured.title')}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                {t('featured.subtitle')}
              </p>
            </div>
            <Link
              href="/routers"
              className="group flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-500 dark:text-brand-400"
            >
              {t('featured.viewAll')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Router Grid */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredRouters.map((router) => (
              <RouterCard key={router.id} router={router} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat-card rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-900/50 sm:rounded-2xl sm:p-6">
      <div className="mb-1.5 text-3xl font-extrabold gradient-text sm:text-4xl lg:text-5xl">
        {value}
      </div>
      <div className="text-xs font-medium text-zinc-500 sm:text-sm">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, iconBg, title, description }: { icon: ReactNode; iconBg: string; title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-center transition-all duration-300 hover:border-brand-500/30 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/30 dark:hover:border-brand-500/30 sm:p-8">
      <div className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl sm:h-20 sm:w-20 ${iconBg}`}>
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-bold text-zinc-900 dark:text-white sm:text-xl">{title}</h3>
      <p className="text-sm leading-relaxed text-zinc-500 sm:text-base">{description}</p>
    </div>
  );
}
