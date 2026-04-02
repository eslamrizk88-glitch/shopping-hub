'use client';

import { UploadDropzone } from '@/components/upload/upload-dropzone';
import { useDashboardStore } from '@/lib/hooks/use-dashboard-store';
import { translations } from '@/lib/i18n/translations';

export default function LandingPage() {
  const { locale } = useDashboardStore();
  const t = translations[locale];

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1200px] items-center px-6">
      <section className="w-full space-y-8">
        <div>
          <p className="inline-flex rounded-full bg-brand.green px-3 py-1 text-xs font-semibold text-white">Enterprise BI • AI-Powered</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight">{t.uploadTitle}</h1>
          <p className="mt-4 text-lg opacity-80">{t.uploadSubtitle}</p>
        </div>
        <UploadDropzone />
      </section>
    </div>
  );
}
