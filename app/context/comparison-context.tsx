// Filename: context/comparison-context.tsx
// Version: v0.13.20

'use client';

import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';
import { MAX_COMPARE_COUNT } from '@/lib/constants';
import { comparisonStorage } from '@/lib/storage';

interface ComparisonContextType {
  selectedRouters: string[];
  addRouter: (id: string) => boolean;
  removeRouter: (id: string) => void;
  clearComparison: () => void;
  isInComparison: (id: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [selectedRouters, setSelectedRouters] = useState<string[]>(() =>
    comparisonStorage.load()
  );

  useEffect(() => {
    comparisonStorage.save(selectedRouters);
  }, [selectedRouters]);

  const addRouter = useCallback((id: string) => {
    if (selectedRouters.length >= MAX_COMPARE_COUNT) {
      return false;
    }
    if (!selectedRouters.includes(id)) {
      setSelectedRouters([...selectedRouters, id]);
    }
    return true;
  }, [selectedRouters]);

  const removeRouter = useCallback((id: string) => {
    setSelectedRouters((prev) => prev.filter((r: string) => r !== id));
  }, []);

  const clearComparison = useCallback(() => {
    setSelectedRouters([]);
  }, []);

  const isInComparison = useCallback((id: string) => {
    return selectedRouters.includes(id);
  }, [selectedRouters]);

  // Memoize context value to prevent unnecessary re-renders of consuming components
  const value = useMemo(() => ({
    selectedRouters,
    addRouter,
    removeRouter,
    clearComparison,
    isInComparison,
  }), [selectedRouters, addRouter, removeRouter, clearComparison, isInComparison]);

  return (
    <ComparisonContext.Provider value={value}>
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
