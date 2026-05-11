import { useState } from 'react';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';
import clsx from 'clsx';

interface Row {
  customer_name: string;
  segment: string;
  region: string;
  total_sales: number;
  total_profit: number;
  order_count: number;
  active_years: number;
  first_order: string;
  last_order: string;
  margin_pct: number;
}

const SEG_COLORS: Record<string, string> = {
  'Consumer':     'text-cyan-400',
  'Corporate':    'text-indigo-400',
  'Home Office':  'text-amber-400',
};

const SEG_BG: Record<string, string> = {
  'Consumer':     'bg-cyan-500/10 border-cyan-500/30',
  'Corporate':    'bg-indigo-500/10 border-indigo-500/30',
  'Home Office':  'bg-amber-500/10 border-amber-500/30',
};

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(2)}M` : `$${(v / 1_000).toFixed(1)}K`;
}

type SortKey = 'total_sales' | 'total_profit' | 'order_count';
const sortLabels: Record<SortKey, string> = { total_sales: 'By Sales', total_profit: 'By Profit', order_count: 'By Orders' };

export default function CustomerLTV() {
  const { queryString } = useFilters();
  const [n, setN] = useState(10);
  const [sortBy, setSortBy] = useState<SortKey>('total_sales');

  const { data, loading, error } = useFetch<Row[]>(
    `/api/charts/customer-ltv?${queryString}&n=${n}`
  );

  const rows = (data ?? []).map(d => ({
    ...d,
    total_sales:  parseFloat(String(d.total_sales)),
    total_profit: parseFloat(String(d.total_profit)),
    order_count:  parseInt(String(d.order_count)),
    active_years: parseInt(String(d.active_years)),
    margin_pct:   parseFloat(String(d.margin_pct)),
  })).sort((a, b) => b[sortBy] - a[sortBy]);

  const maxSales = rows[0]?.total_sales ?? 1;

  const actions = (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex text-xs rounded-lg overflow-hidden border border-slate-600">
        {(Object.keys(sortLabels) as SortKey[]).map(s => (
          <button key={s} onClick={() => setSortBy(s)}
            className={clsx('px-3 py-1 transition-colors',
              sortBy === s ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            )}>
            {sortLabels[s]}
          </button>
        ))}
      </div>
      <select value={n} onChange={e => setN(parseInt(e.target.value))}
        className="text-xs bg-slate-700 border border-slate-600 text-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500">
        {[10, 15, 20, 25].map(v => <option key={v} value={v}>Top {v}</option>)}
      </select>
    </div>
  );

  return (
    <ChartCard title="Customer Lifetime Value — Top Customers" chartType="Table" loading={loading} error={error} actions={actions}>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400">
              <th className="text-left py-2 px-3">#</th>
              <th className="text-left py-2 px-3">Customer</th>
              <th className="text-left py-2 px-3">Segment</th>
              <th className="text-left py-2 px-3">Region</th>
              <th className="text-right py-2 px-3">Total Sales</th>
              <th className="text-right py-2 px-3">Total Profit</th>
              <th className="text-right py-2 px-3">Margin</th>
              <th className="text-right py-2 px-3">Orders</th>
              <th className="text-right py-2 px-3">Yrs Active</th>
              <th className="py-2 px-3">Sales Bar</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.customer_name} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                <td className="py-2 px-3 text-slate-500">{i + 1}</td>
                <td className="py-2 px-3 text-slate-200 font-medium max-w-[160px] truncate" title={r.customer_name}>{r.customer_name}</td>
                <td className="py-2 px-3">
                  <span className={clsx('px-1.5 py-0.5 rounded border text-[10px]', SEG_COLORS[r.segment], SEG_BG[r.segment])}>
                    {r.segment}
                  </span>
                </td>
                <td className="py-2 px-3 text-slate-400">{r.region}</td>
                <td className="py-2 px-3 text-right text-indigo-400 font-semibold">{fmt(r.total_sales)}</td>
                <td className={`py-2 px-3 text-right font-semibold ${r.total_profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{fmt(r.total_profit)}</td>
                <td className={`py-2 px-3 text-right ${r.margin_pct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{r.margin_pct}%</td>
                <td className="py-2 px-3 text-right text-slate-300">{r.order_count}</td>
                <td className="py-2 px-3 text-right text-slate-400">{r.active_years}</td>
                <td className="py-2 px-3 w-28">
                  <div className="bg-slate-700 rounded-full h-1.5 w-full">
                    <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${(r.total_sales / maxSales) * 100}%` }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-slate-500 text-center">Sort by Sales, Profit, or Order count · Years Active = distinct years with orders</p>
    </ChartCard>
  );
}
