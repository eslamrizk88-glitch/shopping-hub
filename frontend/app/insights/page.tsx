'use client';

import { AppShell } from '@/components/layout/app-shell';
import { InsightPanel } from '@/components/insights/insight-panel';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';

export default function InsightsPage() {
  const { data } = useDashboardStore();
  return <AppShell>{data ? <InsightPanel insights={data.insights} /> : <p>No insights yet.</p>}</AppShell>;
}
