import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, ReferenceLine,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface Point { order_id: string; total_sales: number; total_profit: number; category: string }

const CAT_COLORS: Record<string, string> = {
  Technology:      '#6366f1',
  Furniture:       '#f59e0b',
  'Office Supplies': '#06b6d4',
};

function fmt(v: number) {
  return v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v.toFixed(0)}`;
}

export default function SalesProfitScatter() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<Point[]>(
    `/api/charts/scatter?${queryString}`
  );

  const byCategory: Record<string, Point[]> = {};
  (data ?? []).forEach(p => {
    const cat = p.category || 'Other';
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push({ ...p, total_sales: parseFloat(String(p.total_sales)), total_profit: parseFloat(String(p.total_profit)) });
  });

  return (
    <ChartCard title="Sales vs Profit (per Order)" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={240}>
        <ScatterChart margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            type="number"
            dataKey="total_sales"
            name="Sales"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            label={{ value: 'Sales', position: 'insideBottom', offset: -2, fill: '#64748b', fontSize: 10 }}
          />
          <YAxis
            type="number"
            dataKey="total_profit"
            name="Profit"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={52}
          />
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            formatter={(v: number, name: string) => [`$${Number(v).toLocaleString()}`, name]}
          />
          <ReferenceLine y={0} stroke="#475569" strokeDasharray="4 2" />
          <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
          {Object.entries(byCategory).map(([cat, pts]) => (
            <Scatter
              key={cat}
              name={cat}
              data={pts}
              fill={CAT_COLORS[cat] ?? '#8b5cf6'}
              opacity={0.7}
              r={3}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
