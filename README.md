# Executive AI Analytics Platform

A production-oriented, enterprise-style analytics platform that ingests Excel/CSV files and auto-generates executive dashboards for banking, AML, compliance, finance, audit, and operations use cases.

## Core capabilities implemented

- Universal ingestion for `.xlsx`, `.xls`, `.csv`.
- Automatic header-row detection and relevant-sheet selection.
- Data cleaning and normalization (dedupe, whitespace cleanup, column normalization).
- Semantic schema inference engine (metrics, amounts, dates, statuses, IDs, entities, location, risk).
- Dynamic KPI detection and chart recommendation.
- AI-style data-driven insight generation (executive + analyst mode + anomaly notes).
- Data quality profiling panel with issues and recommended actions.
- Executive dashboard UI with premium card layout, motion, ECharts visualization, and AG Grid drill-down.
- Premium executive visual direction: layered cards, restrained motion, refined shadows, polished spacing, and professional light/dark themes.
- Templates save/load API and UI.
- Audit log API and UI.
- i18n scaffolding (English/Arabic), theme presets, dark mode support.
- Export endpoints for CSV/XLSX and audit JSON.

---

## Architecture overview

### Backend (`FastAPI + pandas`)

```
backend/app/
  api/routes.py                 # REST endpoints
  services/storage.py           # upload/template/audit persistence abstraction
  services/pipeline.py          # orchestrates full dashboard generation flow
  engines/
    workbook_analyzer.py        # header detection + sheet scoring
    data_cleaner.py             # normalization and cleaning
    schema_inference.py         # semantic field classification
    kpi_detector.py             # smart KPI generation
    chart_recommender.py        # adaptive chart suggestions
    insights_engine.py          # narrative insight generation
    profile_engine.py           # data quality profiling
  models/schemas.py             # pydantic contracts
  main.py                       # app entrypoint
```

### Frontend (`Next.js + TypeScript + Tailwind + ECharts + AG Grid`)

```
frontend/
  app/
    page.tsx                    # premium upload/landing page
    dashboard/page.tsx          # full dynamic executive dashboard
    profiling/page.tsx          # data quality profiling view
    insights/page.tsx           # narrative insights view
    templates/page.tsx          # saved templates view
    settings/page.tsx           # locale and theme controls
    audit/page.tsx              # audit events
  components/
    upload/                     # upload UX
    dashboard/                  # KPI cards, chart panels, AG Grid table
    insights/                   # insight panels
    profiling/                  # profiling panels
    layout/                     # app shell and navigation
  lib/
    api/client.ts               # backend API client
    hooks/use-dashboard-store.tsx
    i18n/translations.ts
    theme/presets.ts
    utils/types.ts
```

---

## Setup

## 1) Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

---

## API summary

- `POST /api/upload` (multipart file) → full generated dashboard payload.
- `POST /api/templates` → save template config.
- `GET /api/templates` → list templates.
- `GET /api/audit` → list audit trail events.
- `POST /api/export/csv` → export filtered dataset CSV.
- `POST /api/export/xlsx` → export filtered dataset XLSX.
- `GET /api/export/audit` → export audit log JSON.
- `GET /health` → healthcheck.

---

## Demo data

Sample enterprise-style data file included:

- `frontend/public/demo-data/banking_operations_sample.csv`
- `backend/data/banking_operations_sample.csv`

Upload it from the landing page to preview the full flow.

---

## Extension notes

This implementation is intentionally modular and ready to extend for:

- Authentication and RBAC middleware.
- Persistent DB for datasets/templates/audits.
- Cloud object storage (S3/Azure Blob) storage adapter.
- Background task queue (Celery/RQ) for heavy workbook processing.
- LLM provider integration for richer narrative generation.
- Scheduled report generation and email distribution.
- PDF/PNG rendering service for board-ready exports.
- Multi-tenant enterprise deployment.

---

## Brand/theme

Banking premium preset included:

- Primary: `#006A4E`
- Secondary: `#C3A76A`

Theme architecture allows adding more enterprise presets without hardcoding brand assumptions.
