import { useState } from 'react';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';
import clsx from 'clsx';

interface Row {
  name: string;
  total_profit: number;
  total_sales: number;
  order_count: number;
  margin_pct: number;
}

type DimType = 'products' | 'subcategory' | 'customer';
const dimLabels: Record<DimType, string> = { products: 'Products', subcategory: 'Sub-Category', customer: 'Customers' };

function fmt(v: number) {
  const abs = Math.abs(v);
  return abs >= 1_000_000 ? `$${(v / 1_000_000).toFixed(2)}M` : `$${(v / 1_000).toFixed(1)}K`;
}

export default function LossLeaderboard() {
  const { queryString } = useFilters();
  const [dim, setDim] = useState<DimType>('products');
  const [n, setN] = useState(10);

  const { data, loading, error } = useFetch<Row[]>(
    `/api/charts/loss-leaderboard?${queryString}&dim=${dim}&n=${n}`
  );

  const rows = (data ?? []).map(d => ({
    ...d,
    total_profit: parseFloat(String(d.total_profit)),
    total_sales:  parseFloat(String(d.total_sales)),
    order_count:  parseInt(String(d.order_count)),
    margin_pct:   parseFloat(String(d.margin_pct)),
  }));

  const worst = rows[0]?.total_profit ?? -1;

  const actions = (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex text-xs rounded-lg overflow-hidden border border-slate-600">
        {(Object.keys(dimLabels) as DimType[]).map(d => (
          <button key={d} onClick={() => setDim(d)}
            className={clsx('px-3 py-1 transition-colors',
              dim === d ? 'bg-rose-700 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            )}>
            {dimLabels[d]}
          </button>
        ))}
      </div>
      <select value={n} onChange={e => setN(parseInt(e.target.value))}
        className="text-xs bg-slate-700 border border-slate-600 text-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-rose-500">
        {[5, 10, 15, 20].map(v => <option key={v} value={v}>Top {v}</option>)}
      </select>
    </div>
  );

  return (
    <ChartCard title={`Loss Leaderboard — Worst ${dimLabels[dim]} by Profit`} chartType="Table" loading={loading} error={error} actions={actions}>
      {rows.length === 0 ? (
        <div className="text-center text-slate-400 text-sm py-8">No loss-making {dimLabels[dim].toLowerCase()} in current filter</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400">
                <th className="text-left py-2 px-3">#</th>
                <th className="text-left py-2 px-3">Name</th>
                <th className="text-right py-2 px-3">Total Loss</th>
                <th className="text-right py-2 px-3">Sales</th>
                <th className="text-right py-2 px-3">Margin</th>
                <th className="text-right py-2 px-3">Orders</th>
                <th className="py-2 px-3">Loss Bar</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const barPct = worst !== 0 ? (r.total_profit / worst) * 100 : 0;
                return (
                  <tr key={r.name} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                    <td className="py-2 px-3 text-slate-500">{i + 1}</td>
                    <td className="py-2 px-3 text-slate-200 max-w-[200px] truncate" title={r.name}>{r.name}</td>
                    <td className="py-2 px-3 text-right text-rose-400 font-semibold">{fmt(r.total_profit)}</td>
                    <td className="py-2 px-3 text-right text-slate-300">{fmt(r.total_sales)}</td>
                    <td className="py-2 px-3 text-right text-rose-400">{r.margin_pct}%</td>
                    <td className="py-2 px-3 text-right text-slate-400">{Number(r.order_count).toLocaleString()}</td>
                    <td className="py-2 px-3 w-32">
                      <div className="bg-slate-700 rounded-full h-1.5 w-full">
                        <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: `${barPct}%` }} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-[10px] text-slate-500 text-center">Only loss-making entries shown (profit &lt; 0)</p>
    </ChartCard>
  );
}
