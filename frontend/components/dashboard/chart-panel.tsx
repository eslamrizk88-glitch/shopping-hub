'use client';

import ReactECharts from 'echarts-for-react';

function buildOption(chart: any, rows: any[]) {
  if (chart.chart_type === 'table') return null;
  const xValues = chart.x ? rows.map((r) => r[chart.x]) : [];
  const yValues = chart.y ? rows.map((r) => Number(r[chart.y] ?? 0)) : [];

  if (chart.chart_type === 'line' || chart.chart_type === 'area') {
    return { xAxis: { type: 'category', data: xValues }, yAxis: { type: 'value' }, series: [{ data: yValues, type: 'line', areaStyle: chart.chart_type === 'area' ? {} : undefined, smooth: true }] };
  }
  if (chart.chart_type === 'bar' || chart.chart_type === 'stacked_bar') {
    return { xAxis: { type: 'category', data: xValues }, yAxis: { type: 'value' }, series: [{ data: yValues, type: 'bar', itemStyle: { borderRadius: 8 } }] };
  }
  if (chart.chart_type === 'scatter') {
    return { xAxis: {}, yAxis: {}, series: [{ type: 'scatter', data: rows.map((r) => [Number(r[chart.x]), Number(r[chart.y])]) }] };
  }
  if (chart.chart_type === 'donut') {
    return { series: [{ type: 'pie', radius: ['45%', '70%'], data: rows.slice(0, 8).map((r) => ({ name: r[chart.x], value: Number(r[chart.y] ?? 0) })) }] };
  }
  return { xAxis: { type: 'category', data: xValues }, yAxis: { type: 'value' }, series: [{ data: yValues, type: 'bar' }] };
}

export function ChartPanel({ chart, rows }: { chart: any; rows: any[] }) {
  const option = buildOption(chart, rows.slice(0, 80));
  return (
    <article className="glass rounded-2xl p-4 shadow-premium">
      <div className="mb-3">
        <h3 className="text-lg font-semibold">{chart.title}</h3>
        <p className="text-xs opacity-70">{chart.rationale}</p>
      </div>
      {option ? <ReactECharts option={option} style={{ height: 280 }} /> : <p className="text-sm opacity-70">See detailed AG Grid panel below for full drill-down.</p>}
    </article>
  );
}
