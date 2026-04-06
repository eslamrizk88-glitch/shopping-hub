'use client';

import { AppShell } from '@/components/layout/app-shell';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';
import { KPIGrid } from '@/components/dashboard/kpi-grid';
import { ChartPanel } from '@/components/dashboard/chart-panel';
import { DataTable } from '@/components/dashboard/data-table';
import { InsightPanel } from '@/components/insights/insight-panel';
import { useMemo, useState } from 'react';

export default function DashboardPage() {
  const { data } = useDashboardStore();
  const [search, setSearch] = useState('');

  const filteredRows = useMemo(() => {
    if (!data) return [];
    if (!search.trim()) return data.preview_rows;
    const query = search.toLowerCase();
    return data.preview_rows.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(query)));
  }, [data, search]);

  if (!data) return <AppShell><p>Upload a dataset from the landing page to begin.</p></AppShell>;

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="glass rounded-3xl p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="premium-title">Executive Operations Dashboard</h1>
              <p className="mt-2 text-sm opacity-80">{data.understanding_summary}</p>
            </div>
            <div className="flex w-full max-w-md items-center gap-2 rounded-xl border bg-white/70 p-2 dark:bg-slate-900/70">
              <input className="w-full bg-transparent px-2 py-1 text-sm outline-none" placeholder="Global search / drill-down" value={search} onChange={(e) => setSearch(e.target.value)} />
              <button className="rounded-lg bg-brand.green px-3 py-1 text-xs text-white" onClick={() => setSearch('')}>Reset</button>
            </div>
          </div>
        </section>

        <KPIGrid kpis={data.kpis} />

        <section className="grid gap-4 xl:grid-cols-2">
          {data.charts.map((chart) => <ChartPanel key={chart.id} chart={chart} rows={filteredRows} />)}
        </section>

        <InsightPanel insights={data.insights} />

        <DataTable rows={filteredRows} />
      </div>
    </AppShell>
  );
}
