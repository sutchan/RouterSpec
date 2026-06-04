// Filename: components/header.tsx
// Version: v0.7.1

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2, Search, Menu, X, Home, HelpCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from '@/context/translation-context';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeSwitcher } from '@/components/theme-switcher';
import Image from 'next/image';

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
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'border-b border-black/10 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/95 shadow-sm'
            : 'border-b border-black/10 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80'
        }`}
      >
        <div className="container mx-auto flex h-14 items-center justify-between px-4 sm:h-16 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            id="logo-link"
            className="flex items-center gap-2 font-bold text-lg text-zinc-900 dark:text-white sm:text-xl transition-transform hover:scale-105"
            onClick={closeMobileMenu}
          >
            <div className="relative h-7 w-7 overflow-hidden rounded-lg sm:h-8 sm:w-8">
              <Image src="/logo.svg" alt="RouterSpec Logo" fill className="object-cover" />
            </div>
            <span className="hidden xs:inline">RouterSpec</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            id="desktop-nav"
            className="hidden items-center gap-5 lg:flex lg:gap-6"
            role="navigation"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                pathname === '/' ? 'text-emerald-600' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {t('nav.home')}
            </Link>
            <Link
              href="/routers"
              className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                pathname === '/routers' ? 'text-emerald-600' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {t('nav.allRouters')}
            </Link>
            <Link
              href="/compare"
              className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                pathname === '/compare' ? 'text-emerald-600' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              {t('nav.compare')}
            </Link>
            <Link
              href="/usage"
              className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                pathname === '/usage' ? 'text-emerald-600' : 'text-zinc-600 dark:text-zinc-400'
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
              className="flex p-2 text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400 lg:hidden touch-target"
              aria-label="Search routers"
            >
              <Search className="h-5 w-5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-toggle"
              className="flex p-2 text-zinc-600 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400 lg:hidden touch-target"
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
              className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/25 dark:bg-emerald-600 dark:hover:bg-emerald-500 sm:px-4 sm:py-2 sm:text-sm"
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
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu */}
      <nav
        id="mobile-nav"
        className={`fixed left-0 right-0 top-14 z-50 w-full overflow-hidden bg-white transition-all duration-300 dark:bg-zinc-950 lg:hidden ${
          mobileMenuOpen ? 'max-h-screen' : 'max-h-0'
        }`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="container mx-auto px-4 py-6 space-y-2">
          {/* Mobile Navigation Links */}
          <Link
            href="/"
            className={`flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium transition-colors touch-target ${
              pathname === '/'
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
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
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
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
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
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
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400'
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
