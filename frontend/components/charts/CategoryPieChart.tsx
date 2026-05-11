import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

const COLORS = ['#6366f1', '#06b6d4', '#f59e0b', '#10b981', '#ec4899'];

interface Datum { category: string; total_sales: number; percentage: number }

export default function CategoryPieChart() {
  const { queryString, setFilters, filters } = useFilters();
  const { data, loading, error } = useFetch<Datum[]>(
    `/api/charts/category-share?${queryString}`
  );

  return (
    <ChartCard title="Category Share" chartType="Pie Chart" loading={loading} error={error}>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={data ?? []}
            dataKey="total_sales"
            nameKey="category"
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            cursor="pointer"
            onClick={(d) => {
              const cat = d.category;
              if (filters.categories.includes(cat)) {
                setFilters({ categories: filters.categories.filter(c => c !== cat) });
              } else {
                setFilters({ categories: [cat] });
              }
            }}
          >
            {(data ?? []).map((_, i) => (
              <Cell
                key={i}
                fill={COLORS[i % COLORS.length]}
                opacity={filters.categories.length === 0 || filters.categories.includes((data ?? [])[i]?.category) ? 1 : 0.3}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={(v: number, name: string) => [`$${v.toLocaleString()}`, name]}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
          />
          <Legend
            formatter={(value, entry) => {
              const d = (data ?? []).find(x => x.category === value);
              return <span style={{ color: '#94a3b8', fontSize: 11 }}>{value} ({d?.percentage ?? 0}%)</span>;
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-slate-500 text-center">Click slice to filter</p>
    </ChartCard>
  );
}
