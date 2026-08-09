// Filename: components/mobile-nav.tsx
// Version: v0.13.17

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/context/translation-context';
import { Home, Search, BarChart2, HelpCircle } from 'lucide-react';

export function MobileNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    { href: '/', label: t('nav.home'), icon: Home, active: pathname === '/' },
    { href: '/routers', label: t('nav.allRouters'), icon: Search, active: pathname.startsWith('/routers') },
    { href: '/compare', label: t('nav.compare'), icon: BarChart2, active: pathname === '/compare' },
    { href: '/usage', label: t('nav.usage'), icon: HelpCircle, active: pathname === '/usage' },
  ];

  return (
    <nav
      id="mobile-bottom-nav"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 bg-white/95 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="flex items-center justify-around h-14 px-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`mobile-nav-item flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-colors touch-target ${
              item.active ? 'active' : ''
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}