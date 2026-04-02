'use client';

export function ProfilePanel({ profile }: { profile: any }) {
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[
          ['Rows', profile.row_count],
          ['Columns', profile.column_count],
          ['Duplicates', profile.duplicate_rows],
          ['Invalid Dates', profile.invalid_dates],
          ['Invalid Numerics', profile.invalid_numerics]
        ].map(([label, value]) => (
          <article key={label as string} className="glass rounded-2xl p-4">
            <p className="text-xs opacity-70">{label as string}</p>
            <p className="text-2xl font-semibold">{value as number}</p>
          </article>
        ))}
      </div>
      <article className="glass rounded-2xl p-5">
        <h3 className="mb-3 text-lg font-semibold">Data Quality Issues</h3>
        <ul className="space-y-2 text-sm">
          {profile.issues.map((issue: any, idx: number) => (
            <li key={idx}>• <strong>{issue.severity.toUpperCase()}:</strong> {issue.issue} — {issue.recommendation}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
