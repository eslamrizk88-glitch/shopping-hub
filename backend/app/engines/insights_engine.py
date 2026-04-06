from __future__ import annotations

import pandas as pd


def generate_insights(df: pd.DataFrame, fields: list[dict], kpis: list[dict]) -> dict:
    executive: list[str] = []
    analyst: list[str] = []
    anomalies: list[str] = []

    if kpis:
        executive.append(f"Dataset contains {kpis[0]['value']:,} records, forming the current executive reporting baseline.")

    amount = next((f["normalized_name"] for f in fields if f["semantic_type"] == "amount"), None)
    category = next((f["normalized_name"] for f in fields if f["semantic_type"] in {"category", "entity", "location"}), None)

    if amount and category:
        grouped = pd.to_numeric(df[amount], errors="coerce").groupby(df[category]).sum().sort_values(ascending=False)
        if not grouped.empty:
            top = grouped.head(1)
            concentration = float(top.iloc[0] / grouped.sum()) if grouped.sum() else 0
            executive.append(f"{top.index[0]} is the top contributor at {concentration:.1%} of total {amount}.")
            analyst.append(f"Top 5 contributors: {', '.join(grouped.head(5).index.astype(str).tolist())}.")
            if concentration > 0.4:
                anomalies.append("Concentration risk detected: top contributor exceeds 40% of total exposure.")

    date_col = next((f["normalized_name"] for f in fields if f["semantic_type"] == "date"), None)
    metric_col = next((f["normalized_name"] for f in fields if f["semantic_type"] in {"metric", "amount", "risk"}), None)
    if date_col and metric_col:
        ts = df[[date_col, metric_col]].copy()
        ts[date_col] = pd.to_datetime(ts[date_col], errors="coerce")
        ts[metric_col] = pd.to_numeric(ts[metric_col], errors="coerce")
        ts = ts.dropna().sort_values(date_col)
        if len(ts) > 3:
            ts["mom"] = ts[metric_col].pct_change()
            if ts["mom"].abs().max() > 0.5:
                anomalies.append("Large period-over-period movement detected (>50%).")
            executive.append("Time-series continuity supports period-over-period governance monitoring.")

    analyst.append("Data quality and schema confidence were integrated into KPI and chart recommendations.")

    return {"executive": executive, "analyst": analyst, "anomalies": anomalies}
