'use client';

import { AppShell } from '@/components/layout/app-shell';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';
import { KPIGrid } from '@/components/dashboard/kpi-grid';
import { ChartPanel } from '@/components/dashboard/chart-panel';
import { DataTable } from '@/components/dashboard/data-table';
import { InsightPanel } from '@/components/insights/insight-panel';

export default function DashboardPage() {
  const { data } = useDashboardStore();
  if (!data) return <AppShell><p>Upload a dataset from the landing page to begin.</p></AppShell>;

  return (
    <AppShell>
      <div className="space-y-6">
        <section className="glass rounded-2xl p-5">
          <h2 className="text-xl font-semibold">Automated Data Understanding</h2>
          <p className="mt-2 text-sm opacity-80">{data.understanding_summary}</p>
        </section>
        <KPIGrid kpis={data.kpis} />
        <section className="grid gap-4 xl:grid-cols-2">
          {data.charts.map((chart) => <ChartPanel key={chart.id} chart={chart} rows={data.preview_rows} />)}
        </section>
        <InsightPanel insights={data.insights} />
        <DataTable rows={data.preview_rows} />
      </div>
    </AppShell>
  );
}
