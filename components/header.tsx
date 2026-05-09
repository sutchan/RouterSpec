// Filename: components/header.tsx
// Version: v0.8.0

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from '@/context/translation-context';
import { LanguageSwitcher } from '@/components/language-switcher';
import Image from 'next/image';

export function Header() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="site-header" className="sticky top-0 z-50 w-full border-b border-white/10 bg-zinc-950/80 backdrop-blur-md">
      <div id="header-container" className="container mx-auto flex h-14 sm:h-16 items-center justify-between px-4">
        <Link href="/" id="logo-link" className="flex items-center gap-2 sm:gap-3 font-bold text-lg sm:text-xl text-white">
          <div className="relative h-7 w-7 sm:h-8 sm:w-8 overflow-hidden rounded-lg">
            <Image src="/logo.svg" alt="RouterSpec Logo" fill className="object-cover" />
          </div>
          <span>RouterSpec</span>
        </Link>

        <nav id="desktop-nav" className="hidden md:flex gap-5 lg:gap-6" role="navigation" aria-label="Main navigation">
          <Link
            href="/routers"
            className={`text-sm font-medium transition-colors hover:text-white ${
              pathname === '/routers' ? 'text-white' : 'text-zinc-400'
            }`}
          >
            {t('nav.allRouters')}
          </Link>
          <Link
            href="/compare"
            className={`text-sm font-medium transition-colors hover:text-white ${
              pathname === '/compare' ? 'text-white' : 'text-zinc-400'
            }`}
          >
            {t('nav.compare')}
          </Link>
        </nav>

        <div id="header-actions" className="flex items-center gap-2 sm:gap-4">
          <LanguageSwitcher />
          <Link href="/routers" id="mobile-search-btn" className="md:hidden p-2 text-zinc-400 hover:text-white">
            <Search className="h-5 w-5" />
          </Link>
          <button
            id="mobile-menu-toggle"
            className="flex md:hidden p-2 text-zinc-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <Link
            href="/compare"
            id="compare-btn"
            className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-zinc-800 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            <BarChart2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">{t('nav.compare')}</span>
          </Link>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`md:hidden border-t border-white/10 bg-zinc-950 ${mobileMenuOpen ? 'block' : 'hidden'}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="container px-4 py-4 space-y-3">
          <Link
            href="/routers"
            className={`block text-base font-medium transition-colors hover:text-white ${
              pathname === '/routers' ? 'text-white' : 'text-zinc-400'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {t('nav.allRouters')}
          </Link>
          <Link
            href="/compare"
            className={`block text-base font-medium transition-colors hover:text-white ${
              pathname === '/compare' ? 'text-white' : 'text-zinc-400'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            {t('nav.compare')}
          </Link>
        </div>
      </nav>
    </header>
  );
}
