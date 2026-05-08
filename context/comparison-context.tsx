// Filename: context/comparison-context.tsx
// Version: v0.6.0

'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface ComparisonContextType {
  selectedRouters: string[];
  addRouter: (id: string) => void;
  removeRouter: (id: string) => void;
  clearComparison: () => void;
  isInComparison: (id: string) => boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export function ComparisonProvider({ children }: { children: ReactNode }) {
  const [selectedRouters, setSelectedRouters] = useState<string[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem('comparison_routers');
    if (stored) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedRouters(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse comparison routers', e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('comparison_routers', JSON.stringify(selectedRouters));
  }, [selectedRouters]);

  const addRouter = (id: string) => {
    if (selectedRouters.length >= 4) {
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
