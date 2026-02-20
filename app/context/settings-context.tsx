// Filename: context/settings-context.tsx
// Version: v0.6.1

'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface Settings {
  theme: 'dark' | 'light' | 'auto';
  defaultSort: 'price-asc' | 'price-desc' | 'release-desc' | 'model-asc';
  itemsPerPage: 12 | 24 | 48;
  enableAnimations: boolean;
  compactMode: boolean;
  showQuickView: boolean;
  language: 'zh-cn' | 'en' | 'zh-tw';
  showReleaseYear: boolean;
  showPrice: boolean;
  showSpecs: boolean;
  defaultView: 'grid' | 'list';
  confirmOnReset: boolean;
}

const defaultSettings: Settings = {
  theme: 'dark',
  defaultSort: 'release-desc',
  itemsPerPage: 12,
  enableAnimations: true,
  compactMode: false,
  showQuickView: true,
  language: 'zh-cn',
  showReleaseYear: true,
  showPrice: true,
  showSpecs: true,
  defaultView: 'grid',
  confirmOnReset: true,
};

interface SettingsContextType {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    const saved = localStorage.getItem('routerspec-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch {
        setSettings(defaultSettings);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('routerspec-settings', JSON.stringify(settings));

    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else if (settings.theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.classList.add('dark');
        root.classList.remove('light');
      } else {
        root.classList.add('light');
        root.classList.remove('dark');
      }
    }
  }, [settings.theme]);

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
