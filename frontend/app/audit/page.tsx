'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { getAudit } from '@/lib/api/client';

export default function AuditPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => { getAudit().then((r) => setEvents(r.events || [])); }, []);

  return (
    <AppShell>
      <section className="space-y-3">
        {events.map((event, idx) => (
          <article key={idx} className="glass rounded-2xl p-4 text-sm">
            <p className="font-semibold">{event.event}</p>
            <p className="opacity-70">{event.timestamp}</p>
            <pre className="mt-2 overflow-auto text-xs">{JSON.stringify(event, null, 2)}</pre>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
