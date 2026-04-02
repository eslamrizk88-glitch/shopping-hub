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
      <header className="sticky top-0 z-40 glass border-b px-6 py-4">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between">
          <Link href="/" className="text-lg font-semibold">{t.uploadTitle}</Link>
          <nav className="flex gap-3 text-sm">
            {routes.map((route) => (
              <Link key={route.href} href={route.href} className={`rounded-full px-4 py-2 ${pathname === route.href ? 'bg-brand.green text-white' : 'bg-slate-200/40 dark:bg-slate-700/50'}`}>
                {t[route.key]}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[1500px] p-6">{children}</main>
    </div>
  );
}
