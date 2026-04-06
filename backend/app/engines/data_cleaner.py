from __future__ import annotations

import re
import pandas as pd


def normalize_column_name(name: str) -> str:
    normalized = re.sub(r"[\W_]+", "_", name.strip().lower()).strip("_")
    return normalized or "unnamed_field"


def dedupe_columns(columns: list[str]) -> list[str]:
    counter: dict[str, int] = {}
    output: list[str] = []
    for col in columns:
        key = normalize_column_name(col)
        counter[key] = counter.get(key, 0) + 1
        output.append(key if counter[key] == 1 else f"{key}_{counter[key]}")
    return output


def normalize_categoricals(df: pd.DataFrame) -> pd.DataFrame:
    for col in df.columns:
        if df[col].dtype == "object":
            df[col] = (
                df[col]
                .astype(str)
                .str.replace(r"\s+", " ", regex=True)
                .str.replace("\u200b", "", regex=False)
                .str.strip()
                .replace({"nan": None, "None": None, "": None})
            )
    return df


def clean_dataframe(df: pd.DataFrame) -> tuple[pd.DataFrame, dict[str, str]]:
    original_map = {str(c): normalize_column_name(str(c)) for c in df.columns}
    df = df.copy()
    df.columns = dedupe_columns([str(c) for c in df.columns])
    df = df.dropna(how="all")
    df = normalize_categoricals(df)
    df = df.drop_duplicates()
    return df, original_map
