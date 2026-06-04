// Filename: components/footer.tsx
// Version: v0.7.1

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { Github, FileText, Shield, ExternalLink, Home, Search, BarChart2 } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="site-footer" className="border-t border-black/10 bg-white dark:border-white/10 dark:bg-zinc-950 py-8 sm:py-12">
      <div id="footer-container" className="container mx-auto px-4">
        <div id="footer-grid" className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div id="footer-brand" className="col-span-2 md:col-span-1">
            <h3 id="footer-logo" className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-zinc-900 dark:text-white">RouterSpec</h3>
            <p id="footer-description" className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm mb-4 max-w-md">
              {t('footer.description')}
            </p>
            <div id="footer-social" className="flex items-center gap-3 sm:gap-4">
              <Link
                href="https://github.com/sutchan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 sm:gap-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors text-xs sm:text-sm"
              >
                <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span>{t('footer.github')}</span>
                <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              </Link>
            </div>
          </div>

          <div id="footer-links-nav">
            <h4 id="footer-links-nav-heading" className="font-medium mb-3 sm:mb-4 text-sm sm:text-base text-zinc-700 dark:text-zinc-200">{t('footer.quickLinks')}</h4>
            <ul id="footer-links-nav-list" className="space-y-2">
              <li>
                <Link href="/" className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors text-xs sm:text-sm">
                  <Home className="h-3 w-3" />
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/routers" className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors text-xs sm:text-sm">
                  <Search className="h-3 w-3" />
                  {t('footer.allRouters')}
                </Link>
              </li>
              <li>
                <Link href="/compare" className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors text-xs sm:text-sm">
                  <BarChart2 className="h-3 w-3" />
                  {t('footer.compareTool')}
                </Link>
              </li>
            </ul>
          </div>

          <div id="footer-links-support">
            <h4 id="footer-links-support-heading" className="font-medium mb-3 sm:mb-4 text-sm sm:text-base text-zinc-700 dark:text-zinc-200">{t('footer.about')}</h4>
            <ul id="footer-links-support-list" className="space-y-2">
              <li>
                <Link href="/usage" className="flex items-center gap-1.5 sm:gap-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors text-xs sm:text-sm">
                  <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{t('nav.usage')}</span>
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="flex items-center gap-1.5 sm:gap-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors text-xs sm:text-sm">
                  <Shield className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span>{t('nav.disclaimer')}</span>
                </Link>
              </li>
            </ul>
          </div>

          <div id="footer-links-stats">
            <h4 id="footer-links-stats-heading" className="font-medium mb-3 sm:mb-4 text-sm sm:text-base text-zinc-700 dark:text-zinc-200">RouterSpec</h4>
            <ul id="footer-links-stats-list" className="space-y-2 text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm">
              <li>103 款路由器</li>
              <li>15 个品牌</li>
              <li>持续更新</li>
            </ul>
          </div>
        </div>

        <div id="footer-bottom" className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-black/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <div id="footer-copyright" className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm">
            <span>© {new Date().getFullYear()} RouterSpec. {t('footer.copyright')}</span>
          </div>
          <div id="footer-version" className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm">
            <span className="px-1.5 py-0.5 sm:px-2 sm:py-1 rounded bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 font-mono text-xs">
              v0.7.1
            </span>
            <span>by Sut</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
