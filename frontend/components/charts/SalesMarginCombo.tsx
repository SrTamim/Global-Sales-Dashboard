import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

function fmtSales(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

type Row = { month: string; total_sales: number; margin_pct: number };

export default function SalesMarginCombo() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<Row[]>(
    `/api/charts/sales-margin-combo?${queryString}`
  );

  return (
    <ChartCard title="Monthly Sales vs Profit Margin" chartType="Combo Chart" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={data ?? []} margin={{ top: 4, right: 52, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            tickFormatter={v => v.slice(0, 7)}
            interval="preserveStartEnd"
          />
          <YAxis
            yAxisId="sales"
            tickFormatter={fmtSales}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={52}
            domain={[0, 'auto']}
          />
          <YAxis
            yAxisId="margin"
            orientation="right"
            tickFormatter={v => `${v.toFixed(1)}%`}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={44}
          />
          <Tooltip
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
            formatter={(v: number, name: string) =>
              name === 'Margin %'
                ? [`${(v ?? 0).toFixed(1)}%`, name]
                : [`$${(v ?? 0).toLocaleString()}`, name]
            }
          />
          <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
          <Bar
            yAxisId="sales"
            dataKey="total_sales"
            name="Sales"
            fill="#6366f1"
            opacity={0.85}
            radius={[2, 2, 0, 0]}
          />
          <Line
            yAxisId="margin"
            dataKey="margin_pct"
            name="Margin %"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#f59e0b' }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
