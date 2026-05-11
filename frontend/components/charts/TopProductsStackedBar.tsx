import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, LabelList,
} from 'recharts';
import { useState, useEffect, useRef } from 'react';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';
import clsx from 'clsx';

interface Item {
  name: string;
  total_sales: number;
  total_profit: number;
}

function fmt(v: number) {
  return v >= 1_000_000
    ? `$${(v / 1_000_000).toFixed(1)}M`
    : `$${(v / 1_000).toFixed(0)}K`;
}

function MultiSelectLocal({
  label, options, selected, onChange,
}: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (v: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = options.filter(o => o.toLowerCase().includes(search.toLowerCase()));
  const toggle = (v: string) =>
    onChange(selected.includes(v) ? selected.filter(s => s !== v) : [...selected, v]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className={clsx(
          'flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg border transition-colors',
          'bg-slate-700 border-slate-600 text-slate-200 hover:border-indigo-500',
          open && 'border-indigo-500'
        )}
      >
        {label}
        {selected.length > 0 && (
          <span className="bg-indigo-600 text-white rounded-full px-1.5 py-0.5 text-[10px] font-bold">
            {selected.length}
          </span>
        )}
        <span className="text-slate-400 text-[10px]">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="absolute z-50 top-full mt-1 left-0 w-64 bg-slate-800 border border-slate-600 rounded-lg shadow-2xl flex flex-col">
          <div className="p-2 border-b border-slate-700">
            <input
              type="text"
              placeholder={`Search ${label.toLowerCase()}…`}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-700 border border-slate-600 text-slate-200 text-xs rounded px-2 py-1 focus:outline-none focus:border-indigo-500 placeholder-slate-500"
            />
          </div>
          <div className="max-h-56 overflow-y-auto">
            {filtered.map(opt => (
              <label
                key={opt}
                className="flex items-center gap-2 px-3 py-1.5 hover:bg-slate-700 cursor-pointer text-xs text-slate-200"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(opt)}
                  onChange={() => toggle(opt)}
                  className="accent-indigo-500"
                />
                <span className="truncate">{opt}</span>
              </label>
            ))}
            {filtered.length === 0 && (
              <div className="px-3 py-2 text-xs text-slate-400">No results</div>
            )}
          </div>
          {selected.length > 0 && (
            <button
              onClick={() => onChange([])}
              className="border-t border-slate-700 px-3 py-1.5 text-xs text-rose-400 hover:bg-slate-700 text-left"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function TopProductsStackedBar() {
  const { queryString } = useFilters();
  const [n, setN] = useState(10);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);

  const { data: allProducts } = useFetch<string[]>('/api/filters/products');
  const { data: opts } = useFetch<{ countries: string[] }>('/api/filters/options');

  const productParam = selectedProducts.map(p => `product=${encodeURIComponent(p)}`).join('&');
  const countryParam = selectedCountries.map(c => `filterCountry=${encodeURIComponent(c)}`).join('&');
  const extra = [productParam, countryParam].filter(Boolean).join('&');

  const url = `/api/charts/top-products-stacked?${queryString}&n=${n}${extra ? `&${extra}` : ''}`;
  const { data, loading, error } = useFetch<Item[]>(url);

  const processed = (data ?? []).map(d => ({
    ...d,
    total_sales:  parseFloat(String(d.total_sales)),
    total_profit: parseFloat(String(d.total_profit)),
  }));

  const actions = (
    <div className="flex items-center gap-2 flex-wrap">
      <MultiSelectLocal
        label="Products"
        options={allProducts ?? []}
        selected={selectedProducts}
        onChange={setSelectedProducts}
      />
      <MultiSelectLocal
        label="Countries"
        options={opts?.countries ?? []}
        selected={selectedCountries}
        onChange={setSelectedCountries}
      />
      <select
        value={n}
        onChange={e => setN(parseInt(e.target.value))}
        className="text-xs bg-slate-700 border border-slate-600 text-slate-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-indigo-500"
      >
        {[5, 10, 15, 20].map(v => (
          <option key={v} value={v}>Top {v}</option>
        ))}
      </select>
    </div>
  );

  return (
    <ChartCard
      title={`Top ${n} Products — Sales & Profit`}
      chartType="Stacked Bar"
      loading={loading}
      error={error}
      actions={actions}
    >
      <ResponsiveContainer width="100%" height={Math.max(300, processed.length * 30)}>
        <BarChart
          data={processed}
          layout="vertical"
          margin={{ top: 4, right: 90, left: 0, bottom: 4 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
          <XAxis
            type="number"
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={190}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            tickFormatter={v => v.length > 24 ? v.slice(0, 23) + '…' : v}
          />
          <Tooltip
            formatter={(v: number, key: string) => [
              `$${(v as number).toLocaleString(undefined, { maximumFractionDigits: 0 })}`,
              key === 'total_sales' ? 'Sales' : 'Profit',
            ]}
            contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
            labelStyle={{ color: '#e2e8f0', fontWeight: 600 }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: '#94a3b8' }}
            formatter={v => v === 'total_sales' ? 'Sales' : 'Profit'}
          />
          <Bar dataKey="total_sales" stackId="a" fill="#6366f1" name="total_sales" radius={[0, 0, 0, 0]}>
            <LabelList
              dataKey="total_sales"
              position="insideLeft"
              formatter={(v: number) => v >= 10_000 ? fmt(v) : ''}
              style={{ fill: '#c7d2fe', fontSize: 9 }}
            />
          </Bar>
          <Bar dataKey="total_profit" stackId="a" fill="#10b981" name="total_profit" radius={[0, 4, 4, 0]}>
            <LabelList
              dataKey="total_profit"
              position="right"
              formatter={fmt}
              style={{ fill: '#6ee7b7', fontSize: 9 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-slate-500 text-center">
        Indigo = Sales · Green = Profit · Filter by product or country above
      </p>
    </ChartCard>
  );
}
