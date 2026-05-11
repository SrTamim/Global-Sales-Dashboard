import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface Row {
  discount_pct: number;
  avg_margin: number;
  total_sales: number;
  order_count: number;
  category: string;
}

const CAT_COLORS: Record<string, string> = {
  'Furniture':        '#f59e0b',
  'Office Supplies':  '#06b6d4',
  'Technology':       '#6366f1',
};

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  const r = Math.max(4, Math.min(18, Math.sqrt(payload.total_sales / 500)));
  const color = CAT_COLORS[payload.category] ?? '#94a3b8';
  return <circle cx={cx} cy={cy} r={r} fill={color} fillOpacity={0.7} stroke={color} strokeWidth={1} />;
};

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d: Row = payload[0]?.payload;
  return (
    <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-xs space-y-1">
      <p className="text-white font-bold">{d.category}</p>
      <p className="text-slate-300">Discount: <span className="text-amber-400">{d.discount_pct}%</span></p>
      <p className="text-slate-300">Avg Margin: <span className={d.avg_margin >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{d.avg_margin}%</span></p>
      <p className="text-slate-300">Orders: {Number(d.order_count).toLocaleString()}</p>
    </div>
  );
};

export default function DiscountProfitScatter() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<Row[]>(`/api/charts/discount-profit?${queryString}`);

  const byCategory = (cat: string) =>
    (data ?? []).filter(d => d.category === cat).map(d => ({
      ...d,
      discount_pct: parseFloat(String(d.discount_pct)),
      avg_margin:   parseFloat(String(d.avg_margin)),
      total_sales:  parseFloat(String(d.total_sales)),
      order_count:  parseInt(String(d.order_count)),
    }));

  const categories = ['Furniture', 'Office Supplies', 'Technology'];

  return (
    <ChartCard
      title="Discount Impact on Profit Margin"
      chartType="Scatter"
      loading={loading}
      error={error}
    >
      <ResponsiveContainer width="100%" height={340}>
        <ScatterChart margin={{ top: 8, right: 24, left: 0, bottom: 24 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis
            type="number" dataKey="discount_pct" name="Discount %"
            domain={[0, 90]} label={{ value: 'Discount %', position: 'insideBottom', offset: -12, fill: '#94a3b8', fontSize: 11 }}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
          />
          <YAxis
            type="number" dataKey="avg_margin" name="Avg Margin %"
            label={{ value: 'Avg Margin %', angle: -90, position: 'insideLeft', offset: 12, fill: '#94a3b8', fontSize: 11 }}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
          />
          <ReferenceLine y={0} stroke="#ef4444" strokeDasharray="6 3" strokeWidth={1.5} label={{ value: 'Break-even', fill: '#ef4444', fontSize: 10, position: 'right' }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8', paddingTop: 8 }} />
          {categories.map(cat => (
            <Scatter
              key={cat}
              name={cat}
              data={byCategory(cat)}
              shape={<CustomDot />}
              fill={CAT_COLORS[cat]}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-slate-500 text-center">
        Bubble size = sales volume · Red line = break-even · Points below red line = losing money
      </p>
    </ChartCard>
  );
}
