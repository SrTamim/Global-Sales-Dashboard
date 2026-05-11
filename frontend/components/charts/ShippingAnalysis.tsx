import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface Row {
  ship_mode: string;
  avg_margin_pct: number;
  avg_shipping_cost: number;
  total_sales: number;
  total_profit: number;
  total_shipping_cost: number;
  order_count: number;
}

const MODE_COLORS: Record<string, string> = {
  'First Class':  '#6366f1',
  'Second Class': '#06b6d4',
  'Standard Class': '#f59e0b',
  'Same Day':     '#10b981',
};

function fmtK(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const d: Row = payload[0]?.payload;
  return (
    <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 text-xs space-y-1 min-w-[180px]">
      <p className="text-white font-bold">{label}</p>
      <p className="text-slate-300">Avg Margin: <span className={d.avg_margin_pct >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{d.avg_margin_pct}%</span></p>
      <p className="text-slate-300">Avg Shipping Cost: <span className="text-amber-400">${Number(d.avg_shipping_cost).toFixed(2)}</span></p>
      <p className="text-slate-300">Total Shipping Cost: <span className="text-amber-400">{fmtK(d.total_shipping_cost)}</span></p>
      <p className="text-slate-300">Total Sales: {fmtK(d.total_sales)}</p>
      <p className="text-slate-300">Total Profit: <span className={d.total_profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{fmtK(d.total_profit)}</span></p>
      <p className="text-slate-300">Orders: {Number(d.order_count).toLocaleString()}</p>
    </div>
  );
};

export default function ShippingAnalysis() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<Row[]>(`/api/charts/shipping-analysis?${queryString}`);

  const rows = (data ?? []).map(d => ({
    ...d,
    avg_margin_pct:      parseFloat(String(d.avg_margin_pct)),
    avg_shipping_cost:   parseFloat(String(d.avg_shipping_cost)),
    total_sales:         parseFloat(String(d.total_sales)),
    total_profit:        parseFloat(String(d.total_profit)),
    total_shipping_cost: parseFloat(String(d.total_shipping_cost)),
    order_count:         parseInt(String(d.order_count)),
  }));

  return (
    <ChartCard title="Shipping Mode — Margin vs Cost Analysis" chartType="Bar Chart" loading={loading} error={error}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Margin by mode */}
        <div>
          <p className="text-xs text-slate-400 mb-2 text-center">Avg Profit Margin % by Ship Mode</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={rows} margin={{ top: 16, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="ship_mode" tick={{ fill: '#94a3b8', fontSize: 9 }} interval={0} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} unit="%" />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avg_margin_pct" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="avg_margin_pct" position="top" formatter={(v: number) => `${v}%`} style={{ fill: '#94a3b8', fontSize: 10 }} />
                {rows.map(r => (
                  <Cell key={r.ship_mode} fill={MODE_COLORS[r.ship_mode] ?? '#6366f1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Avg shipping cost by mode */}
        <div>
          <p className="text-xs text-slate-400 mb-2 text-center">Avg Shipping Cost per Order by Ship Mode</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={rows} margin={{ top: 16, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="ship_mode" tick={{ fill: '#94a3b8', fontSize: 9 }} interval={0} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} tickFormatter={v => `$${v}`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="avg_shipping_cost" radius={[4, 4, 0, 0]}>
                <LabelList dataKey="avg_shipping_cost" position="top" formatter={(v: number) => `$${v.toFixed(0)}`} style={{ fill: '#94a3b8', fontSize: 10 }} />
                {rows.map(r => (
                  <Cell key={r.ship_mode} fill={MODE_COLORS[r.ship_mode] ?? '#6366f1'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary table */}
      <div className="overflow-x-auto mt-2">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-700 text-slate-400">
              <th className="text-left py-2 px-3">Ship Mode</th>
              <th className="text-right py-2 px-3">Orders</th>
              <th className="text-right py-2 px-3">Avg Margin</th>
              <th className="text-right py-2 px-3">Avg Ship Cost</th>
              <th className="text-right py-2 px-3">Total Profit</th>
              <th className="text-right py-2 px-3">Total Ship Cost</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.ship_mode} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                <td className="py-2 px-3">
                  <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: MODE_COLORS[r.ship_mode] ?? '#6366f1' }} />
                  {r.ship_mode}
                </td>
                <td className="py-2 px-3 text-right text-slate-300">{r.order_count.toLocaleString()}</td>
                <td className={`py-2 px-3 text-right font-semibold ${r.avg_margin_pct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{r.avg_margin_pct}%</td>
                <td className="py-2 px-3 text-right text-amber-400">${r.avg_shipping_cost.toFixed(2)}</td>
                <td className={`py-2 px-3 text-right ${r.total_profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{fmtK(r.total_profit)}</td>
                <td className="py-2 px-3 text-right text-amber-400">{fmtK(r.total_shipping_cost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-slate-500 text-center">Helps decide which shipping mode maximises profit</p>
    </ChartCard>
  );
}
