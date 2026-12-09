// Filename: components/nav-links.tsx
// Version: v0.13.37

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/context/translation-context';
import { Home, Search, Building2, BarChart2, HelpCircle } from 'lucide-react';

export interface NavLinkDef {
  href: string;
  labelKey: string;
}

// 主导航配置，集中维护避免散落重复
export const NAV_LINKS: NavLinkDef[] = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/routers', labelKey: 'nav.allRouters' },
  { href: '/brands', labelKey: 'nav.brands' },
  { href: '/compare', labelKey: 'nav.compare' },
  { href: '/usage', labelKey: 'nav.usage' },
];

// 桌面、抽屉与底部导航共用同一套图标映射
export const NAV_ICONS: Record<string, typeof Home> = {
  '/': Home,
  '/routers': Search,
  '/brands': Building2,
  '/compare': BarChart2,
  '/usage': HelpCircle,
};

export function DesktopNavLinks() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <nav
      id="desktop-nav"
      className="hidden items-center gap-1 md:flex"
      role="navigation"
      aria-label={t('a11y.mainNavigation')}
    >
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`nav-link relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
            pathname === link.href
              ? 'active text-brand-600 dark:text-brand-400'
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
          }`}
        >
          {t(link.labelKey)}
        </Link>
      ))}
    </nav>
  );
}
