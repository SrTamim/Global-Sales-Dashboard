import { useState } from 'react';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';
import clsx from 'clsx';

interface Row {
  year: number;
  month: number;
  total_sales: number;
  total_profit: number;
  order_count: number;
}

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

type Metric = 'total_sales' | 'total_profit' | 'order_count';
const metricLabels: Record<Metric, string> = { total_sales: 'Sales', total_profit: 'Profit', order_count: 'Orders' };

function fmtCell(v: number, metric: Metric) {
  if (metric === 'order_count') return v.toLocaleString();
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

function cellColor(value: number, min: number, max: number, metric: Metric): string {
  if (max === min) return 'bg-slate-700';
  const ratio = (value - min) / (max - min);
  if (metric === 'total_profit' && value < 0) {
    const negRatio = Math.min(1, value / min);
    const r = Math.round(239 - negRatio * 100);
    return `rgb(${r},68,68)`;
  }
  const r = Math.round(30  + ratio * (99  - 30));
  const g = Math.round(41  + ratio * (102 - 41));
  const b = Math.round(59  + ratio * (241 - 59));
  return `rgb(${r},${g},${b})`;
}

export default function SeasonalityHeatmap() {
  const { queryString } = useFilters();
  const [metric, setMetric] = useState<Metric>('total_sales');
  const { data, loading, error } = useFetch<Row[]>(`/api/charts/seasonality?${queryString}`);

  const rows = (data ?? []).map(d => ({
    year:         parseInt(String(d.year)),
    month:        parseInt(String(d.month)),
    total_sales:  parseFloat(String(d.total_sales)),
    total_profit: parseFloat(String(d.total_profit)),
    order_count:  parseInt(String(d.order_count)),
  }));

  const years = [...new Set(rows.map(r => r.year))].sort();

  const cell = (year: number, month: number): Row | undefined =>
    rows.find(r => r.year === year && r.month === month);

  const allVals = rows.map(r => r[metric]);
  const minVal = Math.min(...allVals, 0);
  const maxVal = Math.max(...allVals, 1);

  // Monthly totals for rank row
  const monthTotals = MONTHS.map((_, mi) => ({
    month: mi + 1,
    value: rows.filter(r => r.month === mi + 1).reduce((s, r) => s + r[metric], 0),
  }));
  const maxMonthTotal = Math.max(...monthTotals.map(m => m.value), 1);

  const actions = (
    <div className="flex text-xs rounded-lg overflow-hidden border border-slate-600">
      {(Object.keys(metricLabels) as Metric[]).map(m => (
        <button key={m} onClick={() => setMetric(m)}
          className={clsx('px-3 py-1 transition-colors',
            metric === m ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
          )}>
          {metricLabels[m]}
        </button>
      ))}
    </div>
  );

  return (
    <ChartCard title="Seasonality Heatmap — Month × Year" chartType="Heatmap" loading={loading} error={error} actions={actions}>
      <div className="overflow-x-auto">
        <table className="w-full text-xs border-separate border-spacing-1">
          <thead>
            <tr>
              <th className="text-left text-slate-400 py-1 px-2 w-16">Year</th>
              {MONTHS.map(m => (
                <th key={m} className="text-center text-slate-400 py-1 px-1 min-w-[52px]">{m}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {years.map(year => (
              <tr key={year}>
                <td className="text-slate-300 font-semibold py-1 px-2">{year}</td>
                {MONTHS.map((_, mi) => {
                  const c = cell(year, mi + 1);
                  const val = c?.[metric] ?? null;
                  const bg = val !== null
                    ? cellColor(val, minVal, maxVal, metric)
                    : 'transparent';
                  return (
                    <td key={mi} className="rounded text-center py-2 px-1 font-medium transition-all"
                      style={{ background: bg, color: val !== null ? '#fff' : '#475569' }}
                      title={val !== null ? `${year} ${MONTHS[mi]}: ${fmtCell(val, metric)}` : 'No data'}
                    >
                      {val !== null ? fmtCell(val, metric) : '—'}
                    </td>
                  );
                })}
              </tr>
            ))}
            {/* Monthly total rank row */}
            <tr className="border-t border-slate-600">
              <td className="text-slate-500 py-1 px-2 text-[10px]">All Yrs</td>
              {monthTotals.map(mt => {
                const ratio = mt.value / maxMonthTotal;
                const intensity = Math.round(ratio * 100);
                return (
                  <td key={mt.month} className="rounded text-center py-1 px-1 text-[10px]"
                    style={{ background: `rgba(99,102,241,${ratio * 0.8})`, color: '#e2e8f0' }}
                    title={`${MONTHS[mt.month - 1]} total: ${fmtCell(mt.value, metric)}`}
                  >
                    {fmtCell(mt.value, metric)}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-slate-500 text-center">Darker = higher · Last row = all-years total per month · Spot peak seasons instantly</p>
    </ChartCard>
  );
}
