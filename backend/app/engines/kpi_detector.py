from __future__ import annotations

import pandas as pd


def _detect_trend(df: pd.DataFrame, metric_col: str, date_col: str | None) -> float | None:
    if not date_col:
        return None

    ts = df[[date_col, metric_col]].copy()
    ts[date_col] = pd.to_datetime(ts[date_col], errors="coerce")
    ts[metric_col] = pd.to_numeric(ts[metric_col], errors="coerce")
    ts = ts.dropna().sort_values(date_col)
    if len(ts) < 4:
        return None

    recent = ts.tail(max(4, len(ts) // 4))[metric_col].mean()
    prior = ts.head(max(4, len(ts) // 4))[metric_col].mean()
    if prior == 0:
        return None
    return float((recent - prior) / abs(prior))


def detect_kpis(df: pd.DataFrame, fields: list[dict]) -> list[dict]:
    kpis: list[dict] = [
        {"name": "Total Records", "value": int(len(df)), "format": "number", "description": "Total analyzed rows."},
    ]

    numeric_cols = [f["normalized_name"] for f in fields if f["semantic_type"] in {"metric", "amount", "percentage", "risk"}]
    date_col = next((f["normalized_name"] for f in fields if f["semantic_type"] == "date"), None)

    if numeric_cols:
        primary = numeric_cols[0]
        clean = pd.to_numeric(df[primary], errors="coerce")
        trend = _detect_trend(df, primary, date_col)
        kpis.extend(
            [
                {"name": f"Total {primary}", "value": float(clean.sum(skipna=True)), "format": "currency" if "amount" in primary else "number", "description": "Aggregate total for primary measure.", "trend": trend},
                {"name": f"Average {primary}", "value": float(clean.mean(skipna=True) or 0), "format": "number", "description": "Mean for primary measure."},
                {"name": f"Median {primary}", "value": float(clean.median(skipna=True) or 0), "format": "number", "description": "Median for primary measure."},
                {"name": f"Max {primary}", "value": float(clean.max(skipna=True) or 0), "format": "number", "description": "Maximum observed value."},
            ]
        )

    status_cols = [f["normalized_name"] for f in fields if f["semantic_type"] == "status"]
    if status_cols:
        status_counts = df[status_cols[0]].value_counts(dropna=True)
        for label in ["open", "closed", "processed"]:
            matched = int(status_counts[status_counts.index.astype(str).str.lower().str.contains(label)].sum())
            if matched:
                kpis.append({"name": f"{label.title()} Count", "value": matched, "format": "number", "description": f"Rows mapped to {label} workflow status."})

    return kpis[:8]
