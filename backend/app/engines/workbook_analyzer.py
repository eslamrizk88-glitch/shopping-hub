from __future__ import annotations

import pandas as pd


def _header_score(row: pd.Series) -> float:
    values = row.fillna("").astype(str).str.strip()
    non_empty = (values != "").mean()
    uniqueness = values.nunique() / max(len(values), 1)
    penalty = values.str.contains("unnamed", case=False).mean()
    return float((non_empty * 0.7 + uniqueness * 0.3) - (penalty * 0.4))


def detect_header_row(df: pd.DataFrame, scan_limit: int = 10) -> int:
    limit = min(scan_limit, len(df))
    if limit == 0:
        return 0
    scored = [(idx, _header_score(df.iloc[idx])) for idx in range(limit)]
    best = max(scored, key=lambda x: x[1])
    return int(best[0])


def analyze_sheets(excel_file: pd.ExcelFile) -> list[dict[str, float | int | str]]:
    summaries: list[dict[str, float | int | str]] = []
    for sheet_name in excel_file.sheet_names:
        raw = pd.read_excel(excel_file, sheet_name=sheet_name, header=None)
        header_idx = detect_header_row(raw)
        shaped = pd.read_excel(excel_file, sheet_name=sheet_name, header=header_idx)
        rows, cols = shaped.shape
        score = (rows * 0.65 + cols * 0.35) / 100
        summaries.append({"name": sheet_name, "rows": int(rows), "columns": int(cols), "score": float(score)})
    return sorted(summaries, key=lambda s: s["score"], reverse=True)
