// Filename: components/footer.tsx
// Version: v0.13.45

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { VERSION_LABEL } from '@/lib/version';
import { routerSummaries, brands } from '@/lib/summaries';
import { FooterLinks } from '@/components/footer-links';
import { Github, ExternalLink } from 'lucide-react';

export function Footer() {
  const { t, interpolate } = useTranslation();

  return (
    <footer
      id="site-footer"
      className="border-t border-zinc-200/60 bg-white dark:border-zinc-800/60 dark:bg-zinc-950"
    >
      <div id="footer-container" className="page-container py-10 sm:py-12">
        <div id="footer-grid" className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div id="footer-brand" className="col-span-2 md:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 shadow-sm shadow-brand-500/25">
                <svg
                  className="h-5 w-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
                  />
                </svg>
              </div>
              <span className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white">
                Router<span className="gradient-text">Spec</span>
              </span>
            </div>
            <p
              id="footer-description"
              className="mb-4 max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400"
            >
              {t('footer.description')}
            </p>
            <ul id="footer-stats" className="mb-4 flex flex-wrap gap-2 text-xs text-zinc-500">
              <li
                id="footer-stat-routers"
                className="rounded-full border border-zinc-200 px-2.5 py-1 dark:border-white/10 dark:text-zinc-400"
              >
                {interpolate(t('footer.stats.routers'), { count: routerSummaries.length })}
              </li>
              <li
                id="footer-stat-brands"
                className="rounded-full border border-zinc-200 px-2.5 py-1 dark:border-white/10 dark:text-zinc-400"
              >
                {interpolate(t('footer.stats.brands'), { count: brands.length })}
              </li>
              <li className="rounded-full border border-zinc-200 px-2.5 py-1 dark:border-white/10 dark:text-zinc-400">
                {t('footer.stats.updating')}
              </li>
            </ul>
            <div id="footer-social" className="flex items-center gap-3 sm:gap-4">
              <Link
                id="footer-social-github"
                href="https://github.com/sutchan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span className="text-sm">{t('footer.github')}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <FooterLinks />
        </div>

        <div
          id="footer-bottom"
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 dark:border-zinc-800 sm:mt-12 sm:flex-row sm:pt-8"
        >
          <div id="footer-copyright" className="flex items-center gap-2 text-sm text-zinc-500">
            <span>
              © {new Date().getFullYear()} RouterSpec. {t('footer.copyright')}
            </span>
          </div>
          <div id="footer-version" className="flex items-center gap-2 text-sm text-zinc-500">
            <span
              id="app-version-label"
              className="rounded bg-zinc-100 px-2 py-1 font-mono text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
            >
              {VERSION_LABEL}
            </span>
            <span>by Sut</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
