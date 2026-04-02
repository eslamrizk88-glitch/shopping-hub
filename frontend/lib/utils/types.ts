export type FieldProfile = {
  original_name: string;
  normalized_name: string;
  semantic_type: string;
  dtype: string;
  missing_pct: number;
  unique_pct: number;
  rationale: string;
};

export type DashboardData = {
  dataset_id: string;
  selected_sheet: string;
  sheets: { name: string; rows: number; columns: number; score: number }[];
  understanding_summary: string;
  fields: FieldProfile[];
  kpis: { name: string; value: number | string; format: string; trend?: number; description: string }[];
  charts: { id: string; title: string; chart_type: string; x?: string; y?: string; group_by?: string; aggregate: string; rationale: string }[];
  insights: { executive: string[]; analyst: string[]; anomalies: string[] };
  profile: {
    row_count: number;
    column_count: number;
    duplicate_rows: number;
    invalid_dates: number;
    invalid_numerics: number;
    missing_by_column: Record<string, number>;
    outliers_by_column: Record<string, number>;
    issues: { severity: string; issue: string; recommendation: string }[];
  };
  preview_rows: Record<string, string | number>[];
  filters: Record<string, string[]>;
};
