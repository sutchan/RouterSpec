// Filename: context/comparison-context.tsx
// Version: v0.7.1

'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { MAX_COMPARE_COUNT, LOCAL_STORAGE_KEYS } from '@/lib/constants';
import { createStorage } from '@/lib/storage';

interface ComparisonContextType {
  selectedRouters: string[];
  addRouter: (id: string) => void;
  removeRouter: (id: string) => void;
  clearComparison: () => void;
  isInComparison: (id: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

const comparisonStorage = createStorage<string[]>(LOCAL_STORAGE_KEYS.COMPARISON_ROUTERS, {
  defaultValue: [],
  validator: (value): value is string[] => 
    Array.isArray(value) && value.every(item => typeof item === 'string')
});

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [selectedRouters, setSelectedRouters] = useState<string[]>(() => comparisonStorage.get());

  useEffect(() => {
    comparisonStorage.set(selectedRouters);
  }, [selectedRouters]);

  const addRouter = (id: string) => {
    if (selectedRouters.length >= MAX_COMPARE_COUNT) {
      alert('最多只能对比 4 款路由器');
      return;
    }
    if (!selectedRouters.includes(id)) {
      setSelectedRouters([...selectedRouters, id]);
    }
  };

  const removeRouter = (id: string) => {
    setSelectedRouters(selectedRouters.filter((r: string) => r !== id));
  };

  const clearComparison = () => {
    setSelectedRouters([]);
  };

  const isInComparison = (id: string) => {
    return selectedRouters.includes(id);
  };

  return (
    <ComparisonContext.Provider
      value={{ selectedRouters, addRouter, removeRouter, clearComparison, isInComparison }}
    >
      {children}
    </ComparisonContext.Provider>
  );
}

export function useComparison() {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
}
