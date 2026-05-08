// Filename: components/footer.tsx
// Version: v0.7.0

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';
import { Github, FileText, Shield, ExternalLink } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-white/10 bg-zinc-950 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-4">RouterSpec</h3>
            <p className="text-zinc-400 text-sm mb-4">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="https://github.com/sutchan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm"
              >
                <Github className="h-4 w-4" />
                <span>{t('footer.github')}</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-zinc-200">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/routers" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  {t('footer.allRouters')}
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-zinc-400 hover:text-white transition-colors text-sm">
                  {t('footer.compareTool')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-4 text-zinc-200">{t('footer.about')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/usage" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm">
                  <FileText className="h-4 w-4" />
                  <span>{t('nav.usage')}</span>
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm">
                  <Shield className="h-4 w-4" />
                  <span>{t('nav.disclaimer')}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <span>© {new Date().getFullYear()} RouterSpec. {t('footer.copyright')}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <span className="px-2 py-1 rounded bg-zinc-800 text-zinc-300 font-mono text-xs">
              v0.7.0
            </span>
            <span>by Sut</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
