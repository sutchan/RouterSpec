// Filename: app/components/home/faq-section.tsx
// Version: v0.13.53

'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen, ChevronDown, Database } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

export function FaqSection({
  routerCount,
  brandCount,
  updatedAt,
}: {
  routerCount: number;
  brandCount: number;
  updatedAt: string;
}) {
  const { t, interpolate } = useTranslation();
  const items = [
    { q: t('faq.q1'), a: interpolate(t('faq.a1'), { routers: routerCount, brands: brandCount }) },
    { q: t('faq.q2'), a: t('faq.a2') },
    { q: t('faq.q3'), a: interpolate(t('faq.a3'), { date: updatedAt }) },
    { q: t('faq.q4'), a: t('faq.a4') },
  ];

  return (
    <section id="faq-section" className="bg-white py-12 dark:bg-zinc-950 sm:py-16">
      <div className="page-container">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                {t('faq.label')}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
              {t('faq.title')}
            </h2>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              {interpolate(t('faq.updated'), { date: updatedAt })}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/sources"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-brand-300 hover:text-brand-700 dark:border-zinc-700 dark:text-zinc-300"
              >
                <Database className="h-3.5 w-3.5" />
                {t('faq.sources')}
              </Link>
              <Link
                href="/usage"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-brand-300 hover:text-brand-700 dark:border-zinc-700 dark:text-zinc-300"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {t('faq.usage')}
              </Link>
            </div>
          </div>

          <div className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-zinc-50/60 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/60">
            {items.map((item) => (
              <details key={item.q} className="group px-5 py-4 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-zinc-900 dark:text-white sm:text-base">
                  {item.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.a}
                </p>
              </details>
            ))}
            <div className="px-5 py-4 sm:px-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-600 dark:text-brand-300"
              >
                {t('footer.links.about')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
