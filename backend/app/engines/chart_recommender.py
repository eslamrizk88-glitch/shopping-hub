from __future__ import annotations


def recommend_charts(fields: list[dict]) -> list[dict]:
    dims = [f["normalized_name"] for f in fields if f["semantic_type"] in {"category", "status", "location", "entity"}]
    metrics = [f["normalized_name"] for f in fields if f["semantic_type"] in {"metric", "amount", "risk", "percentage"}]
    dates = [f["normalized_name"] for f in fields if f["semantic_type"] == "date"]

    charts: list[dict] = []
    if dates and metrics:
        charts.append({"id": "trend-main", "title": "Trend Analysis", "chart_type": "line", "x": dates[0], "y": metrics[0], "aggregate": "sum", "rationale": "Time dimension and metric detected."})
    if dims and metrics:
        charts.append({"id": "ranking", "title": "Category Ranking", "chart_type": "bar", "x": dims[0], "y": metrics[0], "aggregate": "sum", "rationale": "Dimension-to-metric comparison."})
    if len(dims) > 1 and metrics:
        charts.append({"id": "stacked-status", "title": "Status by Dimension", "chart_type": "stacked_bar", "x": dims[0], "y": metrics[0], "group_by": dims[1], "aggregate": "sum", "rationale": "Multi-dimensional comparison."})
    if dims and len(dims) >= 2:
        charts.append({"id": "heatmap", "title": "Concentration Heatmap", "chart_type": "heatmap", "x": dims[0], "y": dims[1], "aggregate": "count", "rationale": "Dense categorical matrix."})
    if metrics and len(metrics) > 1:
        charts.append({"id": "scatter", "title": "Outlier Scatter", "chart_type": "scatter", "x": metrics[0], "y": metrics[1], "aggregate": "mean", "rationale": "Dual numeric fields enable outlier patterns."})
    charts.append({"id": "detail-table", "title": "Detailed Drill-down Table", "chart_type": "table", "rationale": "Enterprise-grade transaction review."})

    return charts[:8]
