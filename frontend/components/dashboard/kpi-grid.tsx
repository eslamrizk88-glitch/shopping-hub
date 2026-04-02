'use client';

import { motion } from 'framer-motion';

export function KPIGrid({ kpis }: { kpis: { name: string; value: number | string; format: string; trend?: number; description: string }[] }) {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-4">
      {kpis.map((kpi, index) => (
        <motion.article
          key={kpi.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          className="glass rounded-3xl p-6"
        >
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{kpi.name}</p>
          <p className="mt-3 text-3xl font-semibold">{typeof kpi.value === 'number' ? kpi.value.toLocaleString(undefined, { maximumFractionDigits: 2 }) : kpi.value}</p>
          <p className="mt-2 text-xs opacity-75">{kpi.description}</p>
          {typeof kpi.trend === 'number' && <p className={`mt-3 text-xs font-semibold ${kpi.trend >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>{(kpi.trend * 100).toFixed(1)}% vs baseline window</p>}
        </motion.article>
      ))}
    </section>
  );
}
