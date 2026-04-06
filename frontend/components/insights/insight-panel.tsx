'use client';

export function InsightPanel({ insights }: { insights: { executive: string[]; analyst: string[]; anomalies: string[] } }) {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      <article className="glass rounded-2xl p-5">
        <h3 className="mb-2 text-lg font-semibold">Executive Commentary</h3>
        <ul className="space-y-2 text-sm">{insights.executive.map((item) => <li key={item}>• {item}</li>)}</ul>
      </article>
      <article className="glass rounded-2xl p-5">
        <h3 className="mb-2 text-lg font-semibold">Analyst Notes</h3>
        <ul className="space-y-2 text-sm">{insights.analyst.map((item) => <li key={item}>• {item}</li>)}</ul>
      </article>
      <article className="glass rounded-2xl p-5">
        <h3 className="mb-2 text-lg font-semibold">Anomalies & Risks</h3>
        <ul className="space-y-2 text-sm">{insights.anomalies.length ? insights.anomalies.map((item) => <li key={item}>• {item}</li>) : <li>• No material anomalies detected.</li>}</ul>
      </article>
    </section>
  );
}
