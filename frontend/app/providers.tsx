'use client';

import { ThemeProvider } from 'next-themes';
import { DashboardProvider } from '@/lib/hooks/use-dashboard-store';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <DashboardProvider>{children}</DashboardProvider>
    </ThemeProvider>
  );
}
