// Filename: app/usage/usage-sections.tsx
// Version: v0.13.36

'use client';

import { CheckCircle2, ChevronDown, Lightbulb, type LucideIcon } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';

const TONES = {
  brand: 'bg-brand-500/15 text-brand-600 dark:text-brand-400',
  sky: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  violet: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
  amber: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  emerald: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  rose: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
} as const;

export type GuideTone = keyof typeof TONES;

interface GuideSectionProps {
  id: string;
  sectionKey: string;
  icon: LucideIcon;
  tone: GuideTone;
  itemCount: number;
}

export function GuideSection({ id, sectionKey, icon: Icon, tone, itemCount }: GuideSectionProps) {
  const { t } = useTranslation();
  const items = Array.from({ length: itemCount }, (_, index) => String(index + 1));

  return (
    <article
      id={id}
      data-usage-section={sectionKey}
      className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-zinc-900/50"
    >
      <div className="mb-4 flex items-start gap-3">
        <div
          className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl ${TONES[tone]}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {t(`usage.${sectionKey}.title`)}
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {t(`usage.${sectionKey}.desc`)}
          </p>
        </div>
      </div>

      <ol id={`${id}-list`} className="space-y-3">
        {items.map((item) => (
          <li key={item} id={`${id}-item-${item}`} className="flex items-start gap-3">
            <span
              className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${TONES[tone]}`}
              aria-hidden="true"
            >
              {item}
            </span>
            <span className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {t(`usage.${sectionKey}.${item}`)}
            </span>
          </li>
        ))}
      </ol>

      <p
        id={`${id}-tip`}
        className="mt-4 flex items-start gap-2 rounded-xl bg-zinc-50 px-3 py-2.5 text-xs leading-5 text-zinc-500 dark:bg-white/5 dark:text-zinc-400"
      >
        <Lightbulb className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-500" aria-hidden="true" />
        <span>{t(`usage.${sectionKey}.tip`)}</span>
      </p>
    </article>
  );
}

export function QuickStep({ index, stepKey }: { index: number; stepKey: string }) {
  const { t } = useTranslation();

  return (
    <div
      id={`usage-step-${index}`}
      className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-white/10 dark:bg-zinc-900/50"
    >
      <span className="mb-3 inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-zinc-900 px-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-900">
        {String(index).padStart(2, '0')}
      </span>
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
        {t(`usage.steps.${stepKey}.title`)}
      </h3>
      <p className="mt-1.5 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
        {t(`usage.steps.${stepKey}.desc`)}
      </p>
    </div>
  );
}

export function FaqList({ count }: { count: number }) {
  const { t } = useTranslation();
  const items = Array.from({ length: count }, (_, index) => String(index + 1));

  return (
    <div id="usage-faq-list" className="divide-y divide-zinc-200 dark:divide-white/10">
      {items.map((item) => (
        <details key={item} id={`usage-faq-${item}`} className="group py-4">
          <summary className="flex cursor-pointer list-none items-start gap-3 text-sm font-medium text-zinc-900 dark:text-white [&::-webkit-details-marker]:hidden">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-600 dark:text-brand-400"
              aria-hidden="true"
            />
            <span className="flex-1">{t(`usage.faq.${item}.q`)}</span>
            <ChevronDown
              className="mt-0.5 h-4 w-4 flex-shrink-0 text-zinc-400 transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p
            id={`usage-faq-${item}-answer`}
            className="mt-2 pl-7 text-sm leading-6 text-zinc-500 dark:text-zinc-400"
          >
            {t(`usage.faq.${item}.a`)}
          </p>
        </details>
      ))}
    </div>
  );
}
