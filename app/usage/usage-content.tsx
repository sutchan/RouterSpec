// Filename: app/usage/usage-content.tsx
// Version: v0.13.56

'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { FaqList, GuideSection, QuickStep } from './usage-sections';
import { SECTIONS, STEPS, TOC } from './usage-guide-data';

export function UsageContent() {
  const { t } = useTranslation();

  return (
    <div id="usage-page" className="page-container">
      <PageBreadcrumb
        id="usage-breadcrumb"
        items={[{ label: t('nav.home'), href: '/' }, { label: t('nav.usage') }]}
      />

      <header
        id="usage-hero"
        className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-brand-50 via-white to-sky-50 p-6 sm:p-10 dark:border-white/10 dark:from-brand-950/40 dark:via-zinc-900 dark:to-zinc-900"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-700 dark:text-brand-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {t('usage.eyebrow')}
        </span>
        <h1
          id="usage-title"
          className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
        >
          {t('usage.title')}
        </h1>
        <p
          id="usage-subtitle"
          className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base dark:text-zinc-300"
        >
          {t('usage.subtitle')}
        </p>
        <p
          id="usage-intro"
          className="mt-2 max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400"
        >
          {t('usage.intro')}
        </p>

        <div id="usage-cta" className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            id="usage-cta-browse"
            href="/routers"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {t('usage.ctaBrowse')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            id="usage-cta-compare"
            href="/compare"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-white/15 dark:text-zinc-300 dark:hover:border-brand-400 dark:hover:text-brand-300"
          >
            {t('usage.ctaCompare')}
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {t('usage.meta')}
          </span>
        </div>
      </header>

      <nav
        id="usage-toc"
        aria-label={t('usage.tocLabel')}
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        <span className="mr-1 text-xs font-medium text-zinc-400">{t('usage.tocLabel')}</span>
        {TOC.map((item) => (
          <a
            key={item.id}
            id={`usage-toc-${item.key}`}
            href={`#${item.id}`}
            className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-600 transition-colors hover:border-brand-400 hover:text-brand-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-500 dark:hover:text-brand-300"
          >
            {t(`usage.${item.key}`)}
          </a>
        ))}
      </nav>

      <section id="usage-quick-start" className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-lg font-semibold text-zinc-900 sm:text-xl dark:text-white">
            {t('usage.stepsTitle')}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{t('usage.stepsDesc')}</p>
        </div>
        <div id="usage-steps-grid" className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <QuickStep key={step} index={index + 1} stepKey={step} />
          ))}
        </div>
      </section>

      <div id="usage-sections" className="mt-10 grid gap-5 lg:grid-cols-2">
        {SECTIONS.map((section) => (
          <GuideSection
            key={section.id}
            id={section.id}
            sectionKey={section.sectionKey}
            icon={section.icon}
            tone={section.tone}
            itemCount={section.itemCount}
          />
        ))}
      </div>

      <section
        id="usage-faq"
        className="mt-10 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7 dark:border-white/10 dark:bg-zinc-900/50"
      >
        <h2 className="text-lg font-semibold text-zinc-900 sm:text-xl dark:text-white">
          {t('usage.faq.title')}
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t('usage.faq.desc')}</p>
        <div id="usage-faq-list">
          <FaqList count={6} />
        </div>
      </section>

      <section
        id="usage-next"
        className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center sm:p-7 dark:border-white/10 dark:bg-zinc-900/50"
      >
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {t('usage.footerTitle')}
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{t('usage.footerDesc')}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            id="usage-next-browse"
            href="/routers"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            {t('usage.ctaBrowse')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            id="usage-next-compare"
            href="/compare"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-white/15 dark:text-zinc-300"
          >
            {t('usage.ctaCompare')}
          </Link>
        </div>
      </section>
    </div>
  );
}
