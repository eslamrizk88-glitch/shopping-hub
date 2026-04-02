'use client';

import { AppShell } from '@/components/layout/app-shell';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';
import { themePresets } from '@/lib/theme/presets';

export default function SettingsPage() {
  const { locale, setLocale } = useDashboardStore();
  return (
    <AppShell>
      <section className="grid gap-4 lg:grid-cols-2">
        <article className="glass rounded-2xl p-5">
          <h3 className="mb-3 text-lg font-semibold">Internationalization</h3>
          <div className="flex gap-2">
            <button className={`rounded-xl px-4 py-2 ${locale === 'en' ? 'bg-brand.green text-white' : 'bg-slate-200 dark:bg-slate-700'}`} onClick={() => setLocale('en')}>English</button>
            <button className={`rounded-xl px-4 py-2 ${locale === 'ar' ? 'bg-brand.green text-white' : 'bg-slate-200 dark:bg-slate-700'}`} onClick={() => setLocale('ar')}>العربية</button>
          </div>
        </article>
        <article className="glass rounded-2xl p-5">
          <h3 className="mb-3 text-lg font-semibold">Theme Presets</h3>
          <ul className="space-y-2 text-sm">
            {Object.entries(themePresets).map(([key, preset]) => (
              <li key={key}>• {preset.name} ({preset.primary} / {preset.secondary})</li>
            ))}
          </ul>
        </article>
      </section>
    </AppShell>
  );
}
