// Filename: components/mobile-menu.tsx
// Version: v0.13.18

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, BarChart2, HelpCircle } from 'lucide-react';
import { useTranslation } from '@/context/translation-context';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { LanguageSwitcher } from '@/components/language-switcher';
import { NAV_LINKS } from '@/components/nav-links';

const NAV_ICONS: Record<string, typeof Home> = {
  '/': Home,
  '/routers': Search,
  '/compare': BarChart2,
  '/usage': HelpCircle,
};

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <>
      {/* 遮罩层 */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* 移动端菜单面板 */}
      <nav
        id="mobile-nav"
        className={`fixed left-0 right-0 top-14 z-50 w-full overflow-hidden bg-white/95 backdrop-blur-xl dark:bg-zinc-950/95 md:hidden ${
          open ? 'max-h-screen' : 'max-h-0'
        }`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="mx-auto px-4 py-6 space-y-2 sm:px-6">
          {NAV_LINKS.map((link) => {
            const Icon = NAV_ICONS[link.href] ?? Home;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-4 text-base font-medium transition-colors touch-target ${
                  active
                    ? 'bg-brand-50 text-brand-600 dark:bg-brand-900/20 dark:text-brand-400'
                    : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
                onClick={onClose}
              >
                <Icon className="h-5 w-5" />
                {t(link.labelKey)}
              </Link>
            );
          })}

          {/* 分隔线 */}
          <div className="my-4 border-t border-zinc-200 dark:border-zinc-800" />

          {/* 主题切换 - 移动端 */}
          <div className="flex items-center justify-between rounded-xl px-4 py-4 hover:bg-zinc-50 dark:hover:bg-zinc-800 touch-target">
            <span className="text-base font-medium text-zinc-700 dark:text-zinc-300">
              Theme
            </span>
            <ThemeSwitcher />
          </div>

          {/* 语言切换 - 移动端 */}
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
