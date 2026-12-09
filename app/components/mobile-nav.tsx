// Filename: app/components/mobile-nav.tsx
// Version: v0.13.37

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslation } from '@/context/translation-context';
import { NAV_ICONS, NAV_LINKS } from '@/components/nav-links';

// 与桌面导航共用同一份配置，避免新增页面时漏改移动端
export function MobileNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <nav
      id="mobile-bottom-nav"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 bg-white/95 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/95 md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label={t('nav.mobileNav')}
    >
      <div className="flex items-center justify-around h-14 px-1">
        {NAV_LINKS.map(({ href, labelKey }) => {
          const Icon = NAV_ICONS[href];
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`mobile-nav-item flex flex-1 flex-col items-center gap-0.5 px-1 py-2 rounded-lg transition-colors touch-target ${active ? 'active' : ''}`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium whitespace-nowrap">{t(labelKey)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
