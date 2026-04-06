from __future__ import annotations

import pandas as pd


SEMANTIC_HINTS = {
    "amount": ["amount", "value", "balance", "exposure", "amt", "total"],
    "percentage": ["pct", "percent", "%", "ratio"],
    "date": ["date", "time", "created", "updated", "posted"],
    "status": ["status", "stage", "state", "workflow"],
    "id": ["id", "reference", "ref", "txn", "transaction"],
    "entity": ["customer", "client", "account", "entity", "name"],
    "location": ["region", "country", "branch", "city", "office"],
    "risk": ["risk", "alert", "aml", "fraud", "score"],
}


def _label_from_name(name: str, dtype: str, unique_pct: float) -> tuple[str, str]:
    low = name.lower()
    for kind, keywords in SEMANTIC_HINTS.items():
        if any(word in low for word in keywords):
            return kind, f"Matched semantic keywords for {kind}."

    if "date" in dtype:
        return "date", "Detected datetime-compatible type."
    if dtype.startswith("float") or dtype.startswith("int"):
        return ("metric", "Numeric field with aggregation potential.") if unique_pct > 0.05 else ("id", "Low-cardinality numeric identifier.")
    if unique_pct > 0.95:
        return "text", "High-cardinality free-text-like field."
    return "category", "Defaulted to categorical dimension."


def infer_fields(df: pd.DataFrame, original_map: dict[str, str]) -> list[dict]:
    fields = []
    for col in df.columns:
        series = df[col]
        missing_pct = float(series.isna().mean())
        unique_pct = float(series.nunique(dropna=True) / max(len(series), 1))
        label, rationale = _label_from_name(col, str(series.dtype), unique_pct)
        fields.append(
            {
                "original_name": next((k for k, v in original_map.items() if v == col), col),
                "normalized_name": col,
                "semantic_type": label,
                "dtype": str(series.dtype),
                "missing_pct": round(missing_pct, 4),
                "unique_pct": round(unique_pct, 4),
                "rationale": rationale,
            }
        )
    return fields


def understanding_summary(fields: list[dict]) -> str:
    by_type: dict[str, int] = {}
    for field in fields:
        by_type[field["semantic_type"]] = by_type.get(field["semantic_type"], 0) + 1
    ordered = ", ".join(f"{k}: {v}" for k, v in sorted(by_type.items(), key=lambda x: x[0]))
    return f"Schema inference detected {len(fields)} fields ({ordered}). Classification combines semantic naming heuristics, type checks, and cardinality." 
