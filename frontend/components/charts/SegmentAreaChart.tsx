import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

type MonthRow = { month: string; Consumer?: number; Corporate?: number; 'Home Office'?: number };

const SEG_COLORS: Record<string, string> = {
  Consumer:      '#6366f1',
  Corporate:     '#10b981',
  'Home Office': '#f59e0b',
};

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

const SEGMENTS = ['Consumer', 'Corporate', 'Home Office'] as const;

export default function SegmentAreaChart() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<MonthRow[]>(
    `/api/charts/segment-area?${queryString}`
  );

  return (
    <ChartCard title="Sales by Segment Over Time (Stacked Area)" chartType="Stacked Area" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={380}>
        <AreaChart data={data ?? []} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
          <defs>
            {SEGMENTS.map(seg => (
              <linearGradient key={seg} id={`segGrad-${seg.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={SEG_COLORS[seg]} stopOpacity={0.45} />
                <stop offset="95%" stopColor={SEG_COLORS[seg]} stopOpacity={0.05} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            interval="preserveStartEnd"
          />
          <YAxis tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} width={56} />
          <Tooltip
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            formatter={(v: number, name: string) => [`$${Number(v).toLocaleString()}`, name]}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
          {SEGMENTS.map(seg => (
            <Area
              key={seg}
              type="monotone"
              dataKey={seg}
              stackId="seg"
              stroke={SEG_COLORS[seg]}
              strokeWidth={1.5}
              fill={`url(#segGrad-${seg.replace(/\s/g, '')})`}
              dot={false}
              activeDot={{ r: 4 }}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
