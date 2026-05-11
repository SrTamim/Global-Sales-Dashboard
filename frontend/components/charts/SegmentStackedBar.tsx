import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

const SEG_COLORS: Record<string, string> = {
  Consumer:     '#6366f1',
  Corporate:    '#06b6d4',
  'Home Office': '#f59e0b',
};

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

export default function SegmentStackedBar() {
  const { queryString, setFilters, filters } = useFilters();
  const { data, loading, error } = useFetch<Array<Record<string, number | string>>>(
    `/api/charts/segment-sales?${queryString}`
  );

  const segments = ['Consumer', 'Corporate', 'Home Office'];

  return (
    <ChartCard title="Sales by Segment" chartType="Stacked Bar" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data ?? []} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 11 }} />
          <YAxis tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} width={52} />
          <Tooltip
            formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name]}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
          {segments.map(seg => (
            <Bar
              key={seg}
              dataKey={seg}
              stackId="a"
              fill={SEG_COLORS[seg]}
              radius={seg === 'Home Office' ? [4, 4, 0, 0] : [0, 0, 0, 0]}
              cursor="pointer"
              onClick={() => {
                if (filters.segments.includes(seg)) {
                  setFilters({ segments: filters.segments.filter(s => s !== seg) });
                } else {
                  setFilters({ segments: [seg] });
                }
              }}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-slate-500 text-center">Click segment to filter</p>
    </ChartCard>
  );
}
