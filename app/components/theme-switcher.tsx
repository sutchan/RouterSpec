// Filename: components/theme-switcher.tsx
// Version: v0.13.11

'use client';

import { useTheme } from '@/context/theme-context';
import { useTranslation } from '@/context/translation-context';
import { Sun, Moon } from 'lucide-react';

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white dark:text-zinc-400 dark:hover:bg-zinc-200 dark:hover:text-zinc-900"
      aria-label={theme === 'dark' ? t('theme.switchToLight') : t('theme.switchToDark')}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
      <span className="text-xs">{theme === 'dark' ? t('theme.light') : t('theme.dark')}</span>
    </button>
  );
}
