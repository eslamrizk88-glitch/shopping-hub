export const translations = {
  en: {
    uploadTitle: 'Executive Analytics Platform',
    uploadSubtitle: 'Upload Excel or CSV files to auto-generate premium dashboards.',
    dashboard: 'Dashboard',
    profiling: 'Profiling',
    insights: 'Insights',
    templates: 'Templates',
    settings: 'Settings',
    audit: 'Audit Log'
  },
  ar: {
    uploadTitle: 'منصة التحليلات التنفيذية',
    uploadSubtitle: 'قم برفع ملفات Excel أو CSV لإنشاء لوحات معلومات تلقائياً.',
    dashboard: 'لوحة التحكم',
    profiling: 'جودة البيانات',
    insights: 'الرؤى',
    templates: 'القوالب',
    settings: 'الإعدادات',
    audit: 'سجل التدقيق'
  }
};

export type Locale = keyof typeof translations;
