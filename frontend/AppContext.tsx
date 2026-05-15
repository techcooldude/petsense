import React, { createContext, useState, ReactNode, useEffect } from 'react';
import { AppContextType, ViewState } from './types';
import { seedDataIfNeeded, getPets } from './lib/storage';

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [view, setView] = useState<ViewState>('landing');
  const [activeResultId, setActiveResultId] = useState<string | null>(null);

  useEffect(() => {
    seedDataIfNeeded();
    // Auto-route based on data existence
    const pets = getPets();
    if (pets.length > 0 && view === 'landing') {
      // If they have a pet, maybe they just landed. Let them see landing, but they can go to dashboard.
      // Actually, let's keep them on landing until they click Get Started.
    }
  }, []);

  const value = {
    view,
    setView,
    activeResultId,
    setActiveResultId
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
