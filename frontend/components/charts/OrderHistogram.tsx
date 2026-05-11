import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface Bin { bucket: string; count: number | string; bid: number | string }

export default function OrderHistogram() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<Bin[]>(
    `/api/charts/order-distribution?${queryString}`
  );

  const processed = (data ?? []).map(d => ({
    bucket: d.bucket,
    count:  parseInt(String(d.count)),
  }));

  const maxCount = Math.max(...processed.map(d => d.count), 1);

  return (
    <ChartCard title="Order Value Distribution" chartType="Histogram" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={processed} margin={{ top: 4, right: 16, left: 0, bottom: 24 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            dataKey="bucket"
            tick={{ fill: '#94a3b8', fontSize: 9 }}
            angle={-35}
            textAnchor="end"
            interval={0}
          />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} width={40} />
          <Tooltip
            formatter={(v: number) => [v.toLocaleString(), 'Orders']}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {processed.map((d, i) => (
              <Cell key={i} fill={`hsl(${220 + (d.count / maxCount) * 80}, 70%, 55%)`} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
