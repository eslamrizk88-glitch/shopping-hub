from __future__ import annotations

import pandas as pd


def profile_dataframe(df: pd.DataFrame, fields: list[dict]) -> dict:
    invalid_dates = 0
    invalid_numerics = 0
    outliers_by_column: dict[str, int] = {}

    for field in fields:
        col = field["normalized_name"]
        if field["semantic_type"] == "date":
            parsed = pd.to_datetime(df[col], errors="coerce")
            invalid_dates += int(parsed.isna().sum())
        if field["semantic_type"] in {"metric", "amount", "percentage", "risk"}:
            nums = pd.to_numeric(df[col], errors="coerce")
            invalid_numerics += int(nums.isna().sum() - df[col].isna().sum())
            if nums.notna().sum() > 5:
                q1, q3 = nums.quantile(0.25), nums.quantile(0.75)
                iqr = q3 - q1
                if iqr > 0:
                    outliers = ((nums < (q1 - 1.5 * iqr)) | (nums > (q3 + 1.5 * iqr))).sum()
                    outliers_by_column[col] = int(outliers)

    issues = []
    if df.duplicated().sum() > 0:
        issues.append({"severity": "medium", "issue": "Duplicate records detected.", "recommendation": "Review duplicate key candidates and dedupe policy."})
    if invalid_dates > 0:
        issues.append({"severity": "high", "issue": "Invalid date values found.", "recommendation": "Standardize date format before executive reporting."})
    if invalid_numerics > 0:
        issues.append({"severity": "high", "issue": "Numeric conversion failures found.", "recommendation": "Clean symbols/separators and enforce numeric schema."})

    return {
        "row_count": int(len(df)),
        "column_count": int(len(df.columns)),
        "duplicate_rows": int(df.duplicated().sum()),
        "invalid_dates": int(invalid_dates),
        "invalid_numerics": int(max(invalid_numerics, 0)),
        "missing_by_column": {c: float(df[c].isna().mean()) for c in df.columns},
        "outliers_by_column": outliers_by_column,
        "issues": issues,
    }
