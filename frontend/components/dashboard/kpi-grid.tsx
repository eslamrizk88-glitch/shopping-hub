'use client';

import { motion } from 'framer-motion';

export function KPIGrid({ kpis }: { kpis: { name: string; value: number | string; format: string; trend?: number; description: string }[] }) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi, index) => (
        <motion.article
          key={kpi.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="glass rounded-2xl p-5 shadow-premium"
        >
          <p className="text-xs uppercase tracking-wide opacity-70">{kpi.name}</p>
          <p className="mt-2 text-3xl font-semibold">{typeof kpi.value === 'number' ? kpi.value.toLocaleString() : kpi.value}</p>
          {typeof kpi.trend === 'number' && <p className={`mt-2 text-sm ${kpi.trend >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>{(kpi.trend * 100).toFixed(1)}% vs prior period</p>}
        </motion.article>
      ))}
    </section>
  );
}
