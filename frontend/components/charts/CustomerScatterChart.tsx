import {
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ReferenceLine,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface CustomerPoint {
  customer_id: string;
  segment: string;
  order_count: number;
  avg_order_value: number;
  total_profit: number;
}

const SEG_COLORS: Record<string, string> = {
  Consumer:      '#6366f1',
  Corporate:     '#10b981',
  'Home Office': '#f59e0b',
};

function fmt(v: number) {
  return v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v.toFixed(0)}`;
}

export default function CustomerScatterChart() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<CustomerPoint[]>(
    `/api/charts/customer-scatter?${queryString}`
  );

  const bySegment: Record<string, CustomerPoint[]> = {};
  (data ?? []).forEach(d => {
    const seg = d.segment || 'Other';
    if (!bySegment[seg]) bySegment[seg] = [];
    bySegment[seg].push({
      ...d,
      avg_order_value: parseFloat(String(d.avg_order_value)),
      total_profit:    parseFloat(String(d.total_profit)),
    });
  });

  return (
    <ChartCard title="Customer Behaviour: Order Frequency vs Avg Order Value" loading={loading} error={error}>
      <div style={{ marginBottom: 8, padding: '0 8px', fontSize: 11, color: '#64748b' }}>
        Bubble size = total profit · Each dot = one customer · Colors = segment
      </div>
      <ResponsiveContainer width="100%" height={360}>
        <ScatterChart margin={{ top: 8, right: 32, left: 0, bottom: 28 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            type="number"
            dataKey="order_count"
            name="Orders Placed"
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            label={{ value: 'Orders Placed', position: 'insideBottom', offset: -18, fill: '#64748b', fontSize: 11 }}
          />
          <YAxis
            type="number"
            dataKey="avg_order_value"
            name="Avg Order Value"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={60}
            label={{ value: 'Avg Order Value', angle: -90, position: 'insideLeft', offset: 12, fill: '#64748b', fontSize: 11 }}
          />
          <ZAxis type="number" dataKey="total_profit" range={[20, 400]} name="Total Profit" />
          <ReferenceLine y={0} stroke="#475569" strokeDasharray="4 2" />
          <Tooltip
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            formatter={(v: number, name: string) =>
              name === 'Orders Placed' ? [v, name] : [fmt(v), name]
            }
          />
          <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
          {Object.entries(bySegment).map(([seg, pts]) => (
            <Scatter
              key={seg}
              name={seg}
              data={pts}
              fill={SEG_COLORS[seg] ?? '#8b5cf6'}
              fillOpacity={0.6}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
