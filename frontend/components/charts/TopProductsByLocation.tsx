import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useState } from 'react';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';
import clsx from 'clsx';

interface Item { name: string; total_sales: number; total_profit: number; order_count: number }
interface Locations { cities: string[]; countries: string[] }

function fmt(v: number) {
  return v >= 1_000_000 ? `$${(v / 1_000_000).toFixed(1)}M` : `$${(v / 1_000).toFixed(0)}K`;
}

export default function TopProductsByLocation() {
  const { queryString } = useFilters();
  const [locationType,  setLocationType]  = useState<'city' | 'country'>('country');
  const [locationValue, setLocationValue] = useState('');
  const [n, setN] = useState(10);

  const { data: locations } = useFetch<Locations>('/api/filters/locations');
  const locationList = locationType === 'city'
    ? (locations?.cities    ?? [])
    : (locations?.countries ?? []);

  const url = locationValue
    ? `/api/charts/top-products-by-location?${queryString}&locationType=${locationType}&locationValue=${encodeURIComponent(locationValue)}&n=${n}`
    : `/api/charts/top-products-by-location?${queryString}&n=${n}`;

  const { data, loading, error } = useFetch<Item[]>(url);

  const processed = (data ?? []).map(d => ({
    ...d,
    total_sales:  parseFloat(String(d.total_sales)),
    total_profit: parseFloat(String(d.total_profit)),
    order_count:  parseInt(String(d.order_count)),
  }));

  const actions = (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex text-xs rounded-lg overflow-hidden border border-slate-600">
        {(['city', 'country'] as const).map(t => (
          <button key={t} onClick={() => { setLocationType(t); setLocationValue(''); }}
            className={clsx('px-3 py-1 capitalize transition-colors',
              locationType === t ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            )}>
            {t}
          </button>
        ))}
      </div>
      <select value={locationValue} onChange={e => setLocationValue(e.target.value)}
        className="text-xs bg-slate-700 border border-slate-600 text-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500">
        <option value="">All {locationType === 'city' ? 'Cities' : 'Countries'}</option>
        {locationList.map(l => <option key={l} value={l}>{l}</option>)}
      </select>
      <select value={n} onChange={e => setN(parseInt(e.target.value))}
        className="text-xs bg-slate-700 border border-slate-600 text-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-indigo-500">
        {[5, 10, 20].map(v => <option key={v} value={v}>Top {v}</option>)}
      </select>
    </div>
  );

  const title = locationValue
    ? `Top ${n} Products — ${locationValue}`
    : `Top ${n} Products by ${locationType === 'city' ? 'City' : 'Country'}`;

  return (
    <ChartCard title={title} loading={loading} error={error} actions={actions}>
      <ResponsiveContainer width="100%" height={Math.max(280, n * 28)}>
        <BarChart data={processed} layout="vertical" margin={{ top: 4, right: 80, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis type="number" tickFormatter={fmt} tick={{ fill: '#94a3b8', fontSize: 10 }} />
          <YAxis
            type="category" dataKey="name" width={180}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            tickFormatter={v => v.length > 22 ? v.slice(0, 21) + '…' : v}
          />
          <Tooltip
            formatter={(v: number, key: string) => [
              `$${(v as number).toLocaleString()}`,
              key === 'total_sales' ? 'Sales' : 'Profit',
            ]}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
          />
          <Bar dataKey="total_sales" radius={[0, 4, 4, 0]}>
            {processed.map((_, i) => (
              <Cell key={i}
                fill={`hsl(${200 - (i / Math.max(processed.length, 1)) * 50}, 65%, ${58 - (i / Math.max(processed.length, 1)) * 14}%)`}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-slate-500 text-center">Select city or country to drill into top products</p>
    </ChartCard>
  );
}
