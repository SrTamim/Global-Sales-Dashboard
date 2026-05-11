import {
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ReferenceLine,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface BubblePoint {
  region: string;
  total_sales: number;
  total_profit: number;
  order_count: number;
}

const REGION_COLORS: Record<string, string> = {
  Central:  '#6366f1',
  East:     '#10b981',
  West:     '#f59e0b',
  South:    '#ec4899',
};

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

export default function BubbleChart() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<BubblePoint[]>(
    `/api/charts/bubble?${queryString}`
  );

  const points = (data ?? []).map(d => ({
    ...d,
    total_sales:  parseFloat(String(d.total_sales)),
    total_profit: parseFloat(String(d.total_profit)),
  }));

  return (
    <ChartCard title="Region Performance Bubble: Sales × Profit × Order Volume" loading={loading} error={error}>
      <div style={{ marginBottom: 8, padding: '0 8px', fontSize: 11, color: '#64748b' }}>
        Bubble size = total orders · Each bubble = one region
      </div>
      <ResponsiveContainer width="100%" height={360}>
        <ScatterChart margin={{ top: 16, right: 32, left: 0, bottom: 28 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            type="number"
            dataKey="total_sales"
            name="Sales"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            label={{ value: 'Total Sales', position: 'insideBottom', offset: -18, fill: '#64748b', fontSize: 11 }}
          />
          <YAxis
            type="number"
            dataKey="total_profit"
            name="Profit"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={60}
            label={{ value: 'Total Profit', angle: -90, position: 'insideLeft', offset: 12, fill: '#64748b', fontSize: 11 }}
          />
          <ZAxis type="number" dataKey="order_count" range={[500, 3000]} name="Orders" />
          <ReferenceLine y={0} stroke="#475569" strokeDasharray="4 2" />
          <Tooltip
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            formatter={(v: number, name: string) =>
              name === 'Orders' ? [v.toLocaleString(), name] : [fmt(v), name]
            }
          />
          <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
          {points.map(pt => (
            <Scatter
              key={pt.region}
              name={pt.region}
              data={[pt]}
              fill={REGION_COLORS[pt.region] ?? '#8b5cf6'}
              fillOpacity={0.75}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
