'use client';
import { createContext, useContext, useState } from 'react';

const GlobalContext = createContext<{
  unreadCount: number;
  setUnreadCount: (count: number) => void;
} | null>(null);

export const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  const [unreadCount, setUnreadCount] = useState(0);

  return (
    <GlobalContext.Provider value={{ unreadCount, setUnreadCount }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobalContext must be used within a GlobalProvider');
  }
  return context;
};
