import { DashboardData } from '@/lib/utils/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';

export async function uploadDataset(file: File, sheet?: string): Promise<DashboardData> {
  const formData = new FormData();
  formData.append('file', file);
  const suffix = sheet ? `?sheet=${encodeURIComponent(sheet)}` : '';
  const response = await fetch(`${API_BASE}/upload${suffix}`, { method: 'POST', body: formData });
  if (!response.ok) throw new Error('Upload failed');
  return response.json();
}

export async function saveTemplate(payload: Record<string, unknown>) {
  const response = await fetch(`${API_BASE}/templates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return response.json();
}

export async function listTemplates() {
  const response = await fetch(`${API_BASE}/templates`);
  return response.json();
}

export async function getAudit() {
  const response = await fetch(`${API_BASE}/audit`);
  return response.json();
}
