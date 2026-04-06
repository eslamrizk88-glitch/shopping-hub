from __future__ import annotations

from typing import Any, Literal
from pydantic import BaseModel, Field


class SheetSummary(BaseModel):
    name: str
    rows: int
    columns: int
    score: float


class FieldProfile(BaseModel):
    original_name: str
    normalized_name: str
    semantic_type: Literal[
        "metric",
        "amount",
        "percentage",
        "date",
        "category",
        "status",
        "id",
        "entity",
        "location",
        "text",
        "risk",
        "unknown",
    ]
    dtype: str
    missing_pct: float
    unique_pct: float
    rationale: str


class KPI(BaseModel):
    name: str
    value: float | int | str
    format: Literal["number", "currency", "percentage", "text"]
    trend: float | None = None
    description: str


class ChartSpec(BaseModel):
    id: str
    title: str
    chart_type: Literal[
        "line",
        "area",
        "bar",
        "stacked_bar",
        "donut",
        "heatmap",
        "treemap",
        "waterfall",
        "scatter",
        "table",
    ]
    x: str | None = None
    y: str | None = None
    group_by: str | None = None
    aggregate: Literal["sum", "mean", "median", "count", "min", "max"] = "sum"
    rationale: str


class InsightBlock(BaseModel):
    executive: list[str] = Field(default_factory=list)
    analyst: list[str] = Field(default_factory=list)
    anomalies: list[str] = Field(default_factory=list)


class DataQualityIssue(BaseModel):
    severity: Literal["low", "medium", "high"]
    issue: str
    recommendation: str


class DataProfile(BaseModel):
    row_count: int
    column_count: int
    duplicate_rows: int
    invalid_dates: int
    invalid_numerics: int
    missing_by_column: dict[str, float]
    outliers_by_column: dict[str, int]
    issues: list[DataQualityIssue]


class DashboardResponse(BaseModel):
    dataset_id: str
    selected_sheet: str
    sheets: list[SheetSummary]
    understanding_summary: str
    fields: list[FieldProfile]
    kpis: list[KPI]
    charts: list[ChartSpec]
    insights: InsightBlock
    profile: DataProfile
    preview_rows: list[dict[str, Any]]
    filters: dict[str, list[str]]


class TemplatePayload(BaseModel):
    name: str
    locale: str = "en"
    theme: str = "banking-premium"
    selected_kpis: list[str] = Field(default_factory=list)
    chart_ids: list[str] = Field(default_factory=list)
    pinned_filters: dict[str, list[str]] = Field(default_factory=dict)
