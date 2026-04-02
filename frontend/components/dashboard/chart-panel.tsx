'use client';

import ReactECharts from 'echarts-for-react';

function grouped(rows: any[], x: string, y: string) {
  const map = new Map<string, number>();
  for (const row of rows) {
    const key = String(row[x] ?? 'Unknown');
    const value = Number(row[y] ?? 0);
    map.set(key, (map.get(key) ?? 0) + value);
  }
  return [...map.entries()].slice(0, 25);
}

function buildOption(chart: any, rows: any[]) {
  if (chart.chart_type === 'table') return null;

  const hasAxes = chart.x && chart.y;
  const aggregated = hasAxes ? grouped(rows, chart.x, chart.y) : [];
  const xValues = aggregated.map(([x]) => x);
  const yValues = aggregated.map(([, y]) => y);

  const baseGrid = { left: 36, right: 20, top: 24, bottom: 40 };

  if (chart.chart_type === 'line' || chart.chart_type === 'area') {
    return { tooltip: { trigger: 'axis' }, grid: baseGrid, xAxis: { type: 'category', data: xValues }, yAxis: { type: 'value' }, series: [{ data: yValues, type: 'line', smooth: true, areaStyle: chart.chart_type === 'area' ? { opacity: 0.16 } : undefined, lineStyle: { width: 3 } }] };
  }
  if (chart.chart_type === 'bar' || chart.chart_type === 'stacked_bar') {
    return { tooltip: { trigger: 'axis' }, grid: baseGrid, xAxis: { type: 'category', data: xValues, axisLabel: { rotate: xValues.length > 8 ? 25 : 0 } }, yAxis: { type: 'value' }, series: [{ data: yValues, type: 'bar', itemStyle: { borderRadius: 8 } }] };
  }
  if (chart.chart_type === 'scatter') {
    return { tooltip: {}, grid: baseGrid, xAxis: { type: 'value' }, yAxis: { type: 'value' }, series: [{ type: 'scatter', symbolSize: 10, data: rows.slice(0, 200).map((r) => [Number(r[chart.x]), Number(r[chart.y])]) }] };
  }
  if (chart.chart_type === 'donut') {
    return { tooltip: { trigger: 'item' }, series: [{ type: 'pie', radius: ['48%', '72%'], data: aggregated.slice(0, 8).map(([x, y]) => ({ name: x, value: y })) }] };
  }
  return { xAxis: { type: 'category', data: xValues }, yAxis: { type: 'value' }, series: [{ data: yValues, type: 'bar' }] };
}

export function ChartPanel({ chart, rows }: { chart: any; rows: any[] }) {
  const option = buildOption(chart, rows);
  return (
    <article className="glass rounded-3xl p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{chart.title}</h3>
          <p className="text-xs opacity-70">{chart.rationale}</p>
        </div>
        <span className="rounded-full border px-3 py-1 text-[10px] uppercase tracking-wider opacity-70">{chart.chart_type}</span>
      </div>
      {option ? <ReactECharts option={option} style={{ height: 310 }} /> : <p className="text-sm opacity-70">See detailed AG Grid panel below for full drill-down.</p>}
    </article>
  );
}
