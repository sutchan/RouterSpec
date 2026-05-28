// Filename: components/language-switcher.tsx
// Version: v0.8.0

'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from '@/context/translation-context';
import { Globe, X, Check } from 'lucide-react';
import { locales } from '@/lib/translations';
import { useClickOutside } from '@/hooks/use-click-outside';

const localeLabels: Record<string, string> = {
  'zh-CN': '中文',
  'en': 'English',
};

export function LanguageSwitcher() {
  const { locale, setLocale } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropdownRef, () => setIsOpen(false));

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        id="language-switcher-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-white"
        aria-label="Switch language"
        aria-expanded={isOpen}
      >
        <Globe className="h-4 w-4" />
      </button>

      <div
        id="language-dropdown"
        className={`absolute right-0 top-full mt-2 w-32 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-lg py-1 opacity-0 transition-opacity duration-150 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'pointer-events-none'
        }`}
        role="menu"
        aria-orientation="vertical"
      >
        {locales.map((loc) => (
          <button
            key={loc}
            onClick={() => {
              setLocale(loc);
              setIsOpen(false);
            }}
            className={`flex w-full items-center gap-2 px-3 py-2 text-sm transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
              locale === loc
                ? 'text-emerald-600 dark:text-emerald-500'
                : 'text-zinc-700 dark:text-zinc-300'
            }`}
            role="menuitem"
          >
            {locale === loc && <Check className="h-4 w-4" />}
            {localeLabels[loc]}
          </button>
        ))}
      </div>
    </div>
  );
}