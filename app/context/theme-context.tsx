// Filename: app/context/theme-context.tsx
// Version: v0.13.29

'use client';

import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { themeStorage } from '@/lib/storage';
import { useStoredState } from '@/hooks/use-stored-state';

export type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { value: theme, update: setThemeState } = useStoredState(themeStorage);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    root.style.colorScheme = theme;
  }, [theme]);

  const value = useMemo(() => {
    const setTheme = (newTheme: Theme) => setThemeState(newTheme);
    const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
    return { theme, setTheme, toggleTheme };
  }, [theme, setThemeState]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
