import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

const COLORS = ['#6366f1', '#06b6d4', '#f59e0b'];

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

export default function SalesByCategoryChart() {
  const { queryString, setFilters, filters } = useFilters();
  const { data, loading, error } = useFetch<Array<{ category: string; total_sales: number; total_profit: number }>>(
    `/api/charts/sales-by-category?${queryString}`
  );

  return (
    <ChartCard title="Sales by Category" chartType="Bar Chart" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data ?? []} margin={{ top: 4, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 11 }} />
          <YAxis tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} width={52} />
          <Tooltip
            formatter={(v: number) => [`$${v.toLocaleString()}`, 'Sales']}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0' }}
          />
          <Bar dataKey="total_sales" radius={[4, 4, 0, 0]} cursor="pointer"
            onClick={(d) => {
              const cats = filters.categories;
              if (cats.includes(d.category)) {
                setFilters({ categories: cats.filter(c => c !== d.category) });
              } else {
                setFilters({ categories: [d.category] });
              }
            }}
          >
            {(data ?? []).map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-slate-500 text-center">Click bar to filter by category</p>
    </ChartCard>
  );
}
