from __future__ import annotations

from datetime import datetime
from pathlib import Path
import pandas as pd

from app.engines.workbook_analyzer import analyze_sheets, detect_header_row
from app.engines.data_cleaner import clean_dataframe
from app.engines.schema_inference import infer_fields, understanding_summary
from app.engines.kpi_detector import detect_kpis
from app.engines.chart_recommender import recommend_charts
from app.engines.insights_engine import generate_insights
from app.engines.profile_engine import profile_dataframe
from app.services.storage import append_audit


def _read_file(path: Path, sheet_name: str | None = None) -> tuple[pd.DataFrame, list[dict], str]:
    ext = path.suffix.lower()
    if ext in {".xlsx", ".xls"}:
        workbook = pd.ExcelFile(path)
        summaries = analyze_sheets(workbook)
        selected = sheet_name or summaries[0]["name"]
        raw = pd.read_excel(workbook, sheet_name=selected, header=None)
        header_idx = detect_header_row(raw)
        df = pd.read_excel(workbook, sheet_name=selected, header=header_idx)
        return df, summaries, str(selected)

    if ext == ".csv":
        raw = pd.read_csv(path, header=None)
        header_idx = detect_header_row(raw)
        df = pd.read_csv(path, header=header_idx)
        return df, [{"name": "csv", "rows": int(len(df)), "columns": int(len(df.columns)), "score": 1.0}], "csv"

    raise ValueError("Unsupported file type")


def run_pipeline(dataset_id: str, path: Path, sheet_name: str | None = None) -> dict:
    df, sheets, selected_sheet = _read_file(path, sheet_name)
    cleaned, original_map = clean_dataframe(df)
    fields = infer_fields(cleaned, original_map)
    kpis = detect_kpis(cleaned, fields)
    charts = recommend_charts(fields)
    insights = generate_insights(cleaned, fields, kpis)
    profile = profile_dataframe(cleaned, fields)

    dimensions = [f["normalized_name"] for f in fields if f["semantic_type"] in {"category", "status", "location", "entity"}]
    filters = {
        dim: sorted(cleaned[dim].dropna().astype(str).value_counts().head(50).index.tolist())
        for dim in dimensions[:8]
    }

    result = {
        "dataset_id": dataset_id,
        "selected_sheet": selected_sheet,
        "sheets": sheets,
        "understanding_summary": understanding_summary(fields),
        "fields": fields,
        "kpis": kpis,
        "charts": charts,
        "insights": insights,
        "profile": profile,
        "preview_rows": cleaned.head(300).fillna("").to_dict(orient="records"),
        "filters": filters,
    }

    append_audit({"timestamp": datetime.utcnow().isoformat(), "event": "dashboard_generated", "dataset_id": dataset_id, "sheet": selected_sheet})
    return result
