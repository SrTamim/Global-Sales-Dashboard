import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

export default function ProfitAreaChart() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<Array<{ month: string; total_profit: number }>>(
    `/api/charts/profit-over-time?${queryString}`
  );

  return (
    <ChartCard title="Profit Over Time" chartType="Area Chart" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={380}>
        <AreaChart data={data ?? []} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
          <defs>
            <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            interval="preserveStartEnd"
          />
          <YAxis tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} width={52} domain={['auto', 'auto']} />
          <Tooltip
            formatter={(v: number) => [`$${v.toLocaleString()}`, 'Profit']}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <ReferenceLine y={0} stroke="#475569" strokeDasharray="4 2" />
          <Area
            type="monotone"
            dataKey="total_profit"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#profitGrad)"
            dot={false}
            activeDot={{ r: 4, fill: '#10b981' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
