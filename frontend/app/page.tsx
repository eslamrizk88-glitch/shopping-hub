'use client';

import { UploadDropzone } from '@/components/upload/upload-dropzone';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';
import { translations } from '@/lib/i18n/translations';

export default function LandingPage() {
  const { locale } = useDashboardStore();
  const t = translations[locale];

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1400px] items-center px-6 py-12">
      <section className="w-full space-y-8">
        <div className="max-w-4xl">
          <p className="inline-flex rounded-full border bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-brand.green dark:bg-slate-900/70">Enterprise BI Platform</p>
          <h1 className="premium-title mt-5">{t.uploadTitle}</h1>
          <p className="mt-4 text-lg opacity-80">{t.uploadSubtitle}</p>
        </div>
        <UploadDropzone />
      </section>
    </div>
  );
}
