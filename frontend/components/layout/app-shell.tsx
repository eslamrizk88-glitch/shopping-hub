'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { translations } from '@/lib/i18n/translations';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';

const routes = [
  { href: '/dashboard', key: 'dashboard' },
  { href: '/profiling', key: 'profiling' },
  { href: '/insights', key: 'insights' },
  { href: '/templates', key: 'templates' },
  { href: '/settings', key: 'settings' },
  { href: '/audit', key: 'audit' }
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { locale } = useDashboardStore();
  const t = translations[locale];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b bg-white/70 px-6 py-4 backdrop-blur-2xl dark:bg-slate-950/60">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6">
          <Link href="/" className="font-semibold tracking-wide text-brand.green">{t.uploadTitle}</Link>
          <div className="hidden rounded-full border bg-white/70 p-1 md:flex dark:bg-slate-900/70">
            {routes.map((route) => (
              <Link key={route.href} href={route.href} className={`rounded-full px-4 py-2 text-sm transition ${pathname === route.href ? 'bg-brand.green text-white shadow' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700'}`}>
                {t[route.key]}
              </Link>
            ))}
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-[1600px] px-6 py-8">{children}</main>
    </div>
  );
}
