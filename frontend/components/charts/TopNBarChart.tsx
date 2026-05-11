import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useState } from 'react';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';
import clsx from 'clsx';

interface Item { name: string; total_sales: number; total_profit: number; order_count: number }

type DimType   = 'products' | 'subcategory' | 'city' | 'country';
type MetricType = 'sales' | 'profit';

const dimLabels: Record<DimType, string> = { products: 'Products', subcategory: 'Sub-Category', city: 'City', country: 'Country' };
const metricLabels: Record<MetricType, string> = { sales: 'Sales', profit: 'Profit' };

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

interface Props { initialMetric?: MetricType }

export default function TopNBarChart({ initialMetric = 'sales' }: Props) {
  const { queryString } = useFilters();
  const [type,   setType]   = useState<DimType>(  'products');
  const [metric, setMetric] = useState<MetricType>(initialMetric);
  const [n,      setN]      = useState(10);

  const url = `/api/charts/top-n?${queryString}&type=${type}&metric=${metric}&n=${n}`;
  const { data, loading, error } = useFetch<Item[]>(url);

  const processed = (data ?? []).map(d => ({
    ...d,
    total_sales:  parseFloat(String(d.total_sales)),
    total_profit: parseFloat(String(d.total_profit)),
    order_count:  parseInt(String(d.order_count)),
  }));

  const barDataKey = metric === 'sales' ? 'total_sales' : 'total_profit';
  const cellColor  = (i: number) => metric === 'sales'
    ? `hsl(${240 - (i / processed.length) * 60}, 65%, ${60 - (i / processed.length) * 15}%)`
    : `hsl(${150 - (i / processed.length) * 40}, 65%, ${55 - (i / processed.length) * 15}%)`;

  const actions = (
    <div className="flex items-center gap-2 flex-wrap">
      {/* Dimension */}
      <div className="flex text-xs rounded-lg overflow-hidden border border-slate-600">
        {(['products', 'subcategory', 'city', 'country'] as DimType[]).map(t => (
          <button key={t} onClick={() => setType(t)}
            className={clsx('px-3 py-1 capitalize transition-colors',
              type === t ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            )}>
            {dimLabels[t]}
          </button>
        ))}
      </div>
      {/* Metric */}
      <div className="flex text-xs rounded-lg overflow-hidden border border-slate-600">
        {(['sales', 'profit'] as MetricType[]).map(m => (
          <button key={m} onClick={() => setMetric(m)}
            className={clsx('px-3 py-1 capitalize transition-colors',
              metric === m
                ? m === 'sales' ? 'bg-indigo-600 text-white' : 'bg-emerald-700 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            )}>
            {metricLabels[m]}
          </button>
        ))}
      </div>
      {/* N */}
      <select value={n} onChange={e => setN(parseInt(e.target.value))}
        className="text-xs bg-slate-700 border border-slate-600 text-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500">
        {[5, 10, 20].map(v => <option key={v} value={v}>Top {v}</option>)}
      </select>
    </div>
  );

  return (
    <ChartCard
      title={`Top ${n} ${dimLabels[type]} by ${metricLabels[metric]}`}
      chartType="Bar Chart"
      loading={loading} error={error} actions={actions}
    >
      <ResponsiveContainer width="100%" height={Math.max(280, n * 28)}>
        <BarChart data={processed} layout="vertical" margin={{ top: 4, right: 80, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis type="number" tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} />
          <YAxis
            type="category" dataKey="name" width={180}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            tickFormatter={v => v.length > 22 ? v.slice(0, 21) + '…' : v}
          />
          <Tooltip
            formatter={(v: number, key: string) => [
              `$${(v as number).toLocaleString()}`,
              key === 'total_sales' ? 'Sales' : 'Profit',
            ]}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
          />
          <Bar dataKey={barDataKey} radius={[0, 4, 4, 0]}>
            {processed.map((_, i) => <Cell key={i} fill={cellColor(i)} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-slate-500 text-center">Toggle dimension and metric above</p>
    </ChartCard>
  );
}
