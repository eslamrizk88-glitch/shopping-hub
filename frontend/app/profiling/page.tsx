'use client';

import { AppShell } from '@/components/layout/app-shell';
import { ProfilePanel } from '@/components/profiling/profile-panel';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';

export default function ProfilingPage() {
  const { data } = useDashboardStore();
  return <AppShell>{data ? <ProfilePanel profile={data.profile} /> : <p>No profiling results yet.</p>}</AppShell>;
}
