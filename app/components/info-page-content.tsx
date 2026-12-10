// Filename: app/components/info-page-content.tsx
// Version: v0.13.45

'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays, Database, Github, Info, Scale, ShieldCheck } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { PageBreadcrumb } from '@/components/page-breadcrumb';
import { routerSummaries, brands } from '@/lib/summaries';
import { INFO_PAGE_SECTIONS, type InfoPageKey } from '@/lib/info-page-config';

const PAGE_ICONS = {
  about: Info,
  sources: Database,
  privacy: ShieldCheck,
  terms: Scale,
} as const;

interface InfoPageContentProps {
  pageKey: InfoPageKey;
}

export function InfoPageContent({ pageKey }: InfoPageContentProps) {
  const { t, interpolate } = useTranslation();
  const Icon = PAGE_ICONS[pageKey];
  const sections = INFO_PAGE_SECTIONS[pageKey];
  const title = t(`info.${pageKey}.title`);

  return (
    <div id={`${pageKey}-page`} className="page-container py-6 sm:py-8">
      <PageBreadcrumb
        id={`${pageKey}-breadcrumb`}
        items={[{ label: t('nav.home'), href: '/' }, { label: title }]}
      />

      <header
        id={`${pageKey}-hero`}
        className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-brand-50 via-white to-sky-50 p-6 sm:p-10 dark:border-white/10 dark:from-brand-950/40 dark:via-zinc-900 dark:to-zinc-900"
      >
        <span
          id={`${pageKey}-eyebrow`}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-700 dark:text-brand-300"
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {t(`info.${pageKey}.eyebrow`)}
        </span>
        <h1
          id={`${pageKey}-title`}
          className="mt-4 text-2xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
        >
          {title}
        </h1>
        <p
          id={`${pageKey}-subtitle`}
          className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base dark:text-zinc-300"
        >
          {t(`info.${pageKey}.subtitle`)}
        </p>
        <p
          id={`${pageKey}-intro`}
          className="mt-2 max-w-3xl text-sm leading-7 text-zinc-500 dark:text-zinc-400"
        >
          {interpolate(t(`info.${pageKey}.intro`), {
            routers: routerSummaries.length,
            brands: brands.length,
          })}
        </p>
        <p
          id={`${pageKey}-updated`}
          className="mt-4 inline-flex items-center gap-1.5 text-xs text-zinc-400"
        >
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          {t('info.updated')}
        </p>
      </header>

      <nav
        id={`${pageKey}-toc`}
        aria-label={t('info.tocLabel')}
        className="mt-6 flex flex-wrap items-center gap-2"
      >
        <span className="mr-1 text-xs font-medium text-zinc-400">{t('info.tocLabel')}</span>
        {sections.map((section, index) => (
          <a
            key={section}
            id={`${pageKey}-toc-${section}`}
            href={`#${pageKey}-section-${section}`}
            className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-600 transition-colors hover:border-brand-400 hover:text-brand-700 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-brand-500 dark:hover:text-brand-300"
          >
            {index + 1}. {t(`info.${pageKey}.sections.${section}.title`)}
          </a>
        ))}
      </nav>

      <div id={`${pageKey}-sections`} className="mt-8 max-w-4xl space-y-5">
        {sections.map((section, index) => (
          <section
            key={section}
            id={`${pageKey}-section-${section}`}
            aria-labelledby={`${pageKey}-section-${section}-title`}
            className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7 dark:border-white/10 dark:bg-zinc-900/50"
          >
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-xs font-bold text-brand-700 dark:text-brand-300"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h2
                  id={`${pageKey}-section-${section}-title`}
                  className="text-base font-semibold text-zinc-900 sm:text-lg dark:text-white"
                >
                  {t(`info.${pageKey}.sections.${section}.title`)}
                </h2>
                <p className="mt-2 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
                  {t(`info.${pageKey}.sections.${section}.body`)}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section
        id={`${pageKey}-related`}
        className="mt-8 max-w-4xl rounded-2xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6 dark:border-white/10 dark:bg-zinc-900/60"
      >
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">
          {t('info.relatedTitle')}
        </h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link
            id={`${pageKey}-related-browse`}
            href="/routers"
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {t('info.browse')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            id={`${pageKey}-related-compare`}
            href="/compare"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:border-brand-400 dark:hover:text-white"
          >
            {t('info.compare')}
          </Link>
          <a
            id={`${pageKey}-related-feedback`}
            href="https://github.com/sutchan/RouterSpec/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-brand-500 hover:text-brand-700 dark:border-white/15 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:border-brand-400 dark:hover:text-white"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            {t('info.feedback')}
          </a>
        </div>
      </section>
    </div>
  );
}
