// Filename: components/header.tsx
// Version: v0.13.17

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart2, Search, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from '@/context/translation-context';
import { LanguageSwitcher } from '@/components/language-switcher';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { SettingsDialog } from '@/components/settings-dialog';
import { DesktopNavLinks } from '@/components/nav-links';
import { MobileMenu } from '@/components/mobile-menu';
import { Button } from '@/components/ui/button';

export function Header() {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // 路由切换时关闭移动菜单
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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
        className={`sticky top-0 z-50 w-full border-b border-zinc-200/60 dark:border-zinc-800/60 backdrop-blur-xl transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 dark:bg-zinc-950/80 shadow-sm'
            : 'bg-white/60 dark:bg-zinc-950/60'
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
          <DesktopNavLinks />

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

            {/* Settings */}
            <div className="hidden sm:block">
              <SettingsDialog />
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
            <Button asChild size="sm" id="compare-btn" className="shadow-sm shadow-brand-500/20">
              <Link href="/compare">
                <BarChart2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">{t('nav.compare')}</span>
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <MobileMenu open={mobileMenuOpen} onClose={closeMobileMenu} />
    </>
  );
}
