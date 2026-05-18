import {
  ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface SalesRow  { month: string; total_sales: number }
interface ProfitRow { month: string; total_profit: number }
interface Combined  { month: string; total_sales: number; total_profit: number }

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

export default function SalesProfitLineChart() {
  const { queryString } = useFilters();
  const { data: salesData, loading: sl, error: se } = useFetch<SalesRow[]>(
    `/api/charts/sales-over-time?${queryString}`
  );
  const { data: profitData, loading: pl, error: pe } = useFetch<ProfitRow[]>(
    `/api/charts/profit-over-time?${queryString}`
  );

  const loading = sl || pl;
  const error   = se || pe;

  const combined: Combined[] = (salesData ?? []).map(s => {
    const p = (profitData ?? []).find(r => r.month === s.month);
    return { month: s.month, total_sales: s.total_sales, total_profit: p?.total_profit ?? 0 };
  });

  return (
    <ChartCard title="Sales & Profit Over Time" chartType="Line + Area Chart" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={combined} margin={{ top: 4, right: 24, left: 0, bottom: 4 }}>
          <defs>
            <linearGradient id="profitGradCombined" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            tickFormatter={v => v.slice(0, 7)}
            interval="preserveStartEnd"
          />
          <YAxis
            yAxisId="left"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={56}
            domain={[0, 'auto']}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={56}
            domain={['auto', 'auto']}
          />
          <Tooltip
            formatter={(v: number, name: string) => [
              `$${(v as number).toLocaleString()}`,
              name === 'total_sales' ? 'Sales' : 'Profit',
            ]}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Legend
            formatter={v => v === 'total_sales' ? 'Sales' : 'Profit'}
            wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
          />
          <ReferenceLine yAxisId="right" y={0} stroke="#475569" strokeDasharray="4 2" />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="total_sales"
            stroke="#6366f1"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#6366f1' }}
          />
          <Area
            yAxisId="right"
            type="monotone"
            dataKey="total_profit"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#profitGradCombined)"
            dot={false}
            activeDot={{ r: 4, fill: '#10b981' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
