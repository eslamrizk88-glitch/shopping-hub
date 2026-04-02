'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { uploadDataset } from '@/lib/api/client';
import { useRouter } from 'next/navigation';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';

export function UploadDropzone() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { setData } = useDashboardStore();

  const onChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await uploadDataset(file);
      setData(data);
      router.push('/dashboard');
    } catch {
      setError('Upload failed. Please verify file format and retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-[2rem] p-8 md:p-12">
      <label className="group flex cursor-pointer flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-brand.green/40 bg-gradient-to-br from-brand.green/[0.09] to-brand.gold/[0.16] px-6 py-20 text-center transition hover:shadow-2xl">
        <p className="mb-2 text-2xl font-semibold tracking-tight">Upload Excel or CSV and auto-generate an executive dashboard</p>
        <p className="text-sm opacity-80">Automatic sheet scoring, schema intelligence, KPI selection, chart recommendations, and narrative insights.</p>
        <p className="mt-4 rounded-full border px-4 py-1 text-xs uppercase tracking-wider">.xlsx • .xls • .csv</p>
        <input type="file" className="hidden" accept=".xlsx,.xls,.csv" onChange={onChange} />
      </label>
      {loading && <p className="mt-4 text-sm">Processing workbook and generating premium dashboard experience...</p>}
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
    </motion.div>
  );
}
