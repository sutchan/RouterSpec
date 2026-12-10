// Filename: app/components/footer-links.tsx
// Version: v0.13.45

'use client';

import Link from 'next/link';
import { useTranslation } from '@/context/translation-context';

interface FooterLink {
  key: string;
  href: string;
  labelKey: string;
  external?: boolean;
}

interface FooterGroup {
  key: string;
  links: FooterLink[];
}

const GROUPS: FooterGroup[] = [
  {
    key: 'explore',
    links: [
      { key: 'home', href: '/', labelKey: 'nav.home' },
      { key: 'routers', href: '/routers', labelKey: 'footer.allRouters' },
      { key: 'brands', href: '/brands', labelKey: 'nav.brands' },
      { key: 'compare', href: '/compare', labelKey: 'footer.compareTool' },
    ],
  },
  {
    key: 'resources',
    links: [
      { key: 'usage', href: '/usage', labelKey: 'nav.usage' },
      { key: 'sources', href: '/sources', labelKey: 'footer.links.sources' },
      {
        key: 'repository',
        href: 'https://github.com/sutchan/RouterSpec',
        labelKey: 'footer.links.repository',
        external: true,
      },
      {
        key: 'releases',
        href: 'https://github.com/sutchan/RouterSpec/releases',
        labelKey: 'footer.links.releases',
        external: true,
      },
    ],
  },
  {
    key: 'about',
    links: [
      { key: 'about', href: '/about', labelKey: 'footer.links.about' },
      { key: 'privacy', href: '/privacy', labelKey: 'footer.links.privacy' },
      { key: 'terms', href: '/terms', labelKey: 'footer.links.terms' },
      { key: 'disclaimer', href: '/disclaimer', labelKey: 'nav.disclaimer' },
    ],
  },
];

export function FooterLinks() {
  const { t } = useTranslation();

  return (
    <>
      {GROUPS.map((group) => (
        <div
          key={group.key}
          id={`footer-links-${group.key}`}
          className={group.key === 'about' ? 'col-span-2 md:col-span-1' : undefined}
        >
          <h4
            id={`footer-links-${group.key}-heading`}
            className="mb-4 text-sm font-bold text-zinc-900 dark:text-white"
          >
            {t(`footer.groups.${group.key}`)}
          </h4>
          <ul id={`footer-links-${group.key}-list`} className="space-y-2">
            {group.links.map((link) => (
              <li key={link.key}>
                <Link
                  id={`footer-link-${group.key}-${link.key}`}
                  href={link.href}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
