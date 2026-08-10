// Filename: context/theme-context.tsx
// Version: v0.13.21

'use client';

import { createContext, useContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import { themeStorage } from '@/lib/storage';

export type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => themeStorage.load());

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    root.style.colorScheme = theme;
  }, [theme]);

  // Memoize context value to prevent unnecessary re-renders of consuming components.
  // setTheme/toggleTheme only depend on theme, so they are defined inside the memo.
  const value = useMemo(() => {
    const setTheme = (newTheme: Theme) => {
      setThemeState(newTheme);
      themeStorage.save(newTheme);
    };
    const toggleTheme = () => {
      const newTheme = theme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    };
    return {
      theme,
      setTheme,
      toggleTheme,
    };
  }, [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
