// Filename: context/settings-context.tsx
// Version: v0.13.20

'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { settingsStorage, type AppSettings, type DefaultSort, type PageSize } from '@/lib/storage';

interface SettingsContextType {
  showModelImage: boolean;
  setShowModelImage: (value: boolean) => void;
  defaultSort: DefaultSort;
  setDefaultSort: (value: DefaultSort) => void;
  pageSize: PageSize;
  setPageSize: (value: PageSize) => void;
  compactDensity: boolean;
  setCompactDensity: (value: boolean) => void;
  reduceMotion: boolean;
  setReduceMotion: (value: boolean) => void;
}

export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => settingsStorage.load());

  useEffect(() => {
    settingsStorage.save(settings);
  }, [settings]);

  // 将偏好同步到 <html> 的 data 属性，由全局 CSS 控制密度与动画
  useEffect(() => {
    const el = document.documentElement;
    el.dataset.reduceMotion = settings.reduceMotion ? 'true' : 'false';
    el.dataset.density = settings.compactDensity ? 'compact' : 'comfortable';
  }, [settings.reduceMotion, settings.compactDensity]);

  const setShowModelImage = useCallback((value: boolean) => {
    setSettings((prev) => ({ ...prev, showModelImage: value }));
  }, []);

  const setDefaultSort = useCallback((value: DefaultSort) => {
    setSettings((prev) => ({ ...prev, defaultSort: value }));
  }, []);

  const setPageSize = useCallback((value: PageSize) => {
    setSettings((prev) => ({ ...prev, pageSize: value }));
  }, []);

  const setCompactDensity = useCallback((value: boolean) => {
    setSettings((prev) => ({ ...prev, compactDensity: value }));
  }, []);

  const setReduceMotion = useCallback((value: boolean) => {
    setSettings((prev) => ({ ...prev, reduceMotion: value }));
  }, []);

  return (
    <SettingsContext.Provider
      value={{
        showModelImage: settings.showModelImage,
        setShowModelImage,
        defaultSort: settings.defaultSort,
        setDefaultSort,
        pageSize: settings.pageSize,
        setPageSize,
        compactDensity: settings.compactDensity,
        setCompactDensity,
        reduceMotion: settings.reduceMotion,
        setReduceMotion,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
