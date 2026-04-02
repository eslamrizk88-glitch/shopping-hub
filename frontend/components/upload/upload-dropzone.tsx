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
    } catch (e) {
      setError('Upload failed. Please verify file format and retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-8 shadow-premium">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-brand.green/40 bg-gradient-to-br from-brand.green/10 to-brand.gold/10 p-16 text-center">
        <p className="mb-2 text-xl font-semibold">Drop .xlsx / .xls / .csv here or click to upload</p>
        <p className="text-sm opacity-80">Automatic sheet selection, schema inference, KPI and chart generation.</p>
        <input type="file" className="hidden" accept=".xlsx,.xls,.csv" onChange={onChange} />
      </label>
      {loading && <p className="mt-4 text-sm">Processing workbook and generating dashboard...</p>}
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
    </motion.div>
  );
}
