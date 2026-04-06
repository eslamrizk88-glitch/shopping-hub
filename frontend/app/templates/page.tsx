'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { listTemplates, saveTemplate } from '@/lib/api/client';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';

export default function TemplatesPage() {
  const { data, locale } = useDashboardStore();
  const [templates, setTemplates] = useState<any[]>([]);

  useEffect(() => { listTemplates().then((r) => setTemplates(r.templates || [])); }, []);

  const onSave = async () => {
    if (!data) return;
    await saveTemplate({
      name: `Template-${new Date().toISOString()}`,
      locale,
      selected_kpis: data.kpis.map((k) => k.name),
      chart_ids: data.charts.map((c) => c.id),
      pinned_filters: data.filters
    });
    const refreshed = await listTemplates();
    setTemplates(refreshed.templates || []);
  };

  return (
    <AppShell>
      <div className="space-y-4">
        <button className="rounded-xl bg-brand.green px-4 py-2 text-white" onClick={onSave}>Save Current Dashboard Template</button>
        <section className="grid gap-3">
          {templates.map((template, idx) => (
            <article key={idx} className="glass rounded-2xl p-4">
              <h3 className="font-semibold">{template.name}</h3>
              <p className="text-xs opacity-70">Theme: {template.theme} • KPIs: {template.selected_kpis?.length ?? 0}</p>
            </article>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
