import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

const YEAR_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

type ApiResponse = {
  chartData: Array<Record<string, number | string>>;
  years: number[];
};

export default function YoYComparison() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<ApiResponse>(
    `/api/charts/yoy-comparison?${queryString}`
  );

  const rows  = data?.chartData ?? [];
  const years = data?.years     ?? [];

  return (
    <ChartCard title="Year-over-Year Monthly Sales" chartType="Line Chart" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={rows} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10 }} />
          <YAxis tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} width={52} domain={[0, 'auto']} />
          <Tooltip
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
            formatter={(v: number, name: string) => [`$${(v ?? 0).toLocaleString()}`, name]}
          />
          <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
          {years.map((yr, i) => (
            <Line
              key={yr}
              dataKey={String(yr)}
              name={String(yr)}
              stroke={YEAR_COLORS[i % YEAR_COLORS.length]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
