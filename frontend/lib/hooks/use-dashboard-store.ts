'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DashboardData } from '@/lib/utils/types';

type DashboardStore = {
  data: DashboardData | null;
  locale: 'en' | 'ar';
  setData: (value: DashboardData | null) => void;
  setLocale: (value: 'en' | 'ar') => void;
};

const DashboardContext = createContext<DashboardStore | null>(null);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [locale, setLocale] = useState<'en' | 'ar'>('en');

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const value = useMemo(() => ({ data, setData, locale, setLocale }), [data, locale]);
  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboardStore() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboardStore must be used inside DashboardProvider');
  }
  return context;
}
