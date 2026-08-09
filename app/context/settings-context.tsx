// Filename: context/settings-context.tsx
// Version: v0.13.16

'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { settingsStorage, type AppSettings } from '@/lib/storage';

interface SettingsContextType {
  showModelImage: boolean;
  setShowModelImage: (value: boolean) => void;
}

export const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => settingsStorage.load());

  useEffect(() => {
    settingsStorage.save(settings);
  }, [settings]);

  const setShowModelImage = useCallback((value: boolean) => {
    setSettings((prev) => ({ ...prev, showModelImage: value }));
  }, []);

  return (
    <SettingsContext.Provider value={{ showModelImage: settings.showModelImage, setShowModelImage }}>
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
