// Filename: components/header.tsx
// Version: v0.11.0

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2, Search, Menu, X, Home, HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from '@/context/translation-context';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeSwitcher } from '@/components/theme-switcher';

export function Header() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        id="site-header"
        className={`sticky top-0 z-50 w-full border-b border-zinc-200/60 dark:border-zinc-800/60 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl dark:bg-zinc-950/80 shadow-sm'
            : 'bg-white/80 backdrop-blur-xl dark:bg-zinc-950/80'
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            id="logo-link"
            className="flex items-center gap-2.5 cursor-pointer"
            onClick={closeMobileMenu}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 shadow-sm shadow-brand-500/25 sm:h-9 sm:w-9">
              <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.14 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
              </svg>
            </div>
            <span className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-xl">
              Router<span className="gradient-text">Spec</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            id="desktop-nav"
            className="hidden items-center gap-1 md:flex"
            role="navigation"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              className={`nav-link relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === '/' ? 'active text-brand-600 dark:text-brand-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {t('nav.home')}
            </Link>
            <Link
              href="/routers"
              className={`nav-link relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === '/routers' ? 'active text-brand-600 dark:text-brand-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {t('nav.allRouters')}
            </Link>
            <Link
              href="/compare"
              className={`nav-link relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === '/compare' ? 'active text-brand-600 dark:text-brand-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {t('nav.compare')}
            </Link>
            <Link
              href="/usage"
              className={`nav-link relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                pathname === '/usage' ? 'active text-brand-600 dark:text-brand-400' : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              {t('nav.usage')}
            </Link>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Switcher */}
            <div className="hidden sm:block">
              <ThemeSwitcher />
            </div>

            {/* Language Switcher */}
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            {/* Mobile Search */}
            <Link
              href="/routers"
              id="mobile-search-btn"
              className="flex p-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white md:hidden touch-target"
              aria-label="Search routers"
            >
              <Search className="h-5 w-5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              className="flex p-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white md:hidden touch-target"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Compare Button */}
            <Link
              href="/compare"
              id="compare-btn"
              className="flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1.5 text-xs font-medium text-white transition-all hover:bg-brand-500 hover:shadow-lg hover:shadow-brand-500/25 sm:px-4 sm:py-2 sm:text-sm"
            >
              <BarChart2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">{t('nav.compare')}</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu */}
      <nav
        id="mobile-nav"
        className={`fixed left-0 right-0 top-14 z-50 w-full overflow-hidden bg-white/95 backdrop-blur-xl dark:bg-zinc-950/95 md:hidden ${
          mobileMenuOpen ? 'max-h-screen' : 'max-h-0'
        }`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="mx-auto px-4 py-6 space-y-2 sm:px-6">
          {/* Mobile Navigation Links */}
          <Link
            href="/"
            className={`flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium transition-colors touch-target ${
              pathname === '/'
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400'
                : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
            onClick={closeMobileMenu}
          >
            <Home className="h-5 w-5" />
            {t('nav.home')}
          </Link>

          <Link
            href="/routers"
            className={`flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium transition-colors touch-target ${
              pathname === '/routers'
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400'
                : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
            onClick={closeMobileMenu}
          >
            <Search className="h-5 w-5" />
            {t('nav.allRouters')}
          </Link>

          <Link
            href="/compare"
            className={`flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium transition-colors touch-target ${
              pathname === '/compare'
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400'
                : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
            onClick={closeMobileMenu}
          >
            <BarChart2 className="h-5 w-5" />
            {t('nav.compare')}
          </Link>

          <Link
            href="/usage"
            className={`flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium transition-colors touch-target ${
              pathname === '/usage'
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400'
                : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
            onClick={closeMobileMenu}
          >
            <HelpCircle className="h-5 w-5" />
            {t('nav.usage')}
          </Link>

          {/* Divider */}
          <div className="my-4 border-t border-zinc-200 dark:border-zinc-800" />

          {/* Theme Toggle - Mobile */}
          <div className="flex items-center justify-between rounded-xl px-4 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 touch-target">
            <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
              Theme
            </span>
            <ThemeSwitcher />
          </div>

          {/* Language Toggle - Mobile */}
          <div className="flex items-center justify-between rounded-xl px-4 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 touch-target">
            <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
              Language
            </span>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </>
  );
}
