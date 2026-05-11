import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

export default function SalesLineChart() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<Array<{ month: string; total_sales: number }>>(
    `/api/charts/sales-over-time?${queryString}`
  );

  return (
    <ChartCard title="Sales Over Time" chartType="Line Chart" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={data ?? []} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            tickFormatter={v => v.slice(0, 7)}
            interval="preserveStartEnd"
          />
          <YAxis tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} width={52} domain={[0, 'auto']} />
          <Tooltip
            formatter={(v: number) => [`$${v.toLocaleString()}`, 'Sales']}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Line
            type="monotone"
            dataKey="total_sales"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#6366f1' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
