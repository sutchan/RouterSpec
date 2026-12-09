// Filename: components/footer.tsx
// Version: v0.13.37

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { VERSION_LABEL } from '@/lib/version';
import { routerSummaries, brands } from '@/lib/summaries';
import {
  Github,
  FileText,
  Shield,
  ExternalLink,
  Home,
  Search,
  Building2,
  BarChart2,
} from 'lucide-react';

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
            <div className="flex items-center gap-2.5 mb-4">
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
              className="mb-4 max-w-md text-sm text-zinc-500 dark:text-zinc-400"
            >
              {t('footer.description')}
            </p>
            <div id="footer-social" className="flex items-center gap-3 sm:gap-4">
              <Link
                href="https://github.com/sutchan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span className="text-sm">{t('footer.github')}</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div id="footer-links-nav">
            <h4
              id="footer-links-nav-heading"
              className="mb-4 text-sm font-bold text-zinc-900 dark:text-white"
            >
              {t('footer.quickLinks')}
            </h4>
            <ul id="footer-links-nav-list" className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <Home className="h-3.5 w-3.5" />
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link
                  href="/routers"
                  className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <Search className="h-3.5 w-3.5" />
                  {t('footer.allRouters')}
                </Link>
              </li>
              <li>
                <Link
                  href="/brands"
                  className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <Building2 className="h-3.5 w-3.5" />
                  {t('nav.brands')}
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <BarChart2 className="h-3.5 w-3.5" />
                  {t('footer.compareTool')}
                </Link>
              </li>
              <li>
                <Link
                  href="/usage"
                  className="flex items-center gap-1.5 text-sm text-zinc-500 transition-colors dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  {t('nav.usage')}
                </Link>
              </li>
            </ul>
          </div>

          <div id="footer-links-support">
            <h4
              id="footer-links-support-heading"
              className="mb-4 text-sm font-bold text-zinc-900 dark:text-white"
            >
              {t('footer.about')}
            </h4>
            <ul id="footer-links-support-list" className="space-y-2">
              <li>
                <Link
                  href="/disclaimer"
                  className="flex items-center gap-2 text-sm text-zinc-500 transition-colors dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                >
                  <Shield className="h-4 w-4" />
                  <span>{t('nav.disclaimer')}</span>
                </Link>
              </li>
            </ul>
          </div>

          <div id="footer-links-stats">
            <h4
              id="footer-links-stats-heading"
              className="mb-4 text-sm font-bold text-zinc-900 dark:text-white"
            >
              RouterSpec
            </h4>
            <ul
              id="footer-links-stats-list"
              className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400"
            >
              <li id="footer-stat-routers">
                {interpolate(t('footer.stats.routers'), { count: routerSummaries.length })}
              </li>
              <li id="footer-stat-brands">
                {interpolate(t('footer.stats.brands'), { count: brands.length })}
              </li>
              <li>{t('footer.stats.updating')}</li>
            </ul>
          </div>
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
