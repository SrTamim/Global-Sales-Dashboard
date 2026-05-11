import { useEffect, useRef, useState } from 'react';
import { useFilters } from '../context/FiltersContext';
import { useFetch } from '../hooks/useFetch';
import type { FilterOptions } from '../types';
import clsx from 'clsx';

function MultiSelect({
  label, options, selected, onChange,
}: { label: string; options: string[]; selected: string[]; onChange: (v: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggle = (v: string) => {
    onChange(selected.includes(v) ? selected.filter(s => s !== v) : [...selected, v]);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        className={clsx(
          'flex items-center gap-2 px-3 py-2 text-xs rounded-lg border transition-colors',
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
        <span className="text-slate-400">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="absolute z-50 top-full mt-1 left-0 min-w-[180px] bg-slate-800 border border-slate-600 rounded-lg shadow-2xl max-h-64 overflow-y-auto">
          {options.map(opt => (
            <label
              key={opt}
              className="flex items-center gap-2 px-3 py-2 hover:bg-slate-700 cursor-pointer text-xs text-slate-200"
            >
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={() => toggle(opt)}
                className="accent-indigo-500"
              />
              {opt}
            </label>
          ))}
          {options.length === 0 && (
            <div className="px-3 py-2 text-xs text-slate-400">No options</div>
          )}
        </div>
      )}
    </div>
  );
}

export default function FilterBar() {
  const { filters, setFilters, resetFilters } = useFilters();
  const { data: opts } = useFetch<FilterOptions>('/api/filters/options');
  const [search, setSearch] = useState(filters.search);

  useEffect(() => {
    const t = setTimeout(() => setFilters({ search }), 400);
    return () => clearTimeout(t);
  }, [search]);

  const hasActive =
    filters.regions.length > 0 ||
    filters.categories.length > 0 ||
    filters.segments.length > 0 ||
    filters.countries.length > 0 ||
    filters.search !== '' ||
    filters.startDate !== (opts?.minDate ?? '2019-01-01') ||
    filters.endDate !== (opts?.maxDate ?? '2022-12-31');

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-wrap items-center gap-3">
      {/* Date range */}
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={filters.startDate}
          min={opts?.minDate}
          max={opts?.maxDate}
          onChange={e => setFilters({ startDate: e.target.value })}
          className="bg-slate-700 border border-slate-600 text-slate-200 text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-indigo-500"
        />
        <span className="text-slate-500 text-xs">→</span>
        <input
          type="date"
          value={filters.endDate}
          min={opts?.minDate}
          max={opts?.maxDate}
          onChange={e => setFilters({ endDate: e.target.value })}
          className="bg-slate-700 border border-slate-600 text-slate-200 text-xs rounded-lg px-2 py-2 focus:outline-none focus:border-indigo-500"
        />
      </div>

      <div className="w-px h-6 bg-slate-600" />

      <MultiSelect
        label="Regions"
        options={opts?.regions ?? []}
        selected={filters.regions}
        onChange={regions => setFilters({ regions })}
      />
      <MultiSelect
        label="Categories"
        options={opts?.categories ?? []}
        selected={filters.categories}
        onChange={categories => setFilters({ categories })}
      />
      <MultiSelect
        label="Segments"
        options={opts?.segments ?? []}
        selected={filters.segments}
        onChange={segments => setFilters({ segments })}
      />
      <MultiSelect
        label="Countries"
        options={opts?.countries ?? []}
        selected={filters.countries}
        onChange={countries => setFilters({ countries })}
      />

      <div className="w-px h-6 bg-slate-600" />

      {/* Search */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search product / customer…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="bg-slate-700 border border-slate-600 text-slate-200 text-xs rounded-lg pl-7 pr-3 py-2 w-52 focus:outline-none focus:border-indigo-500 placeholder-slate-500"
        />
        <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">🔍</span>
      </div>

      {hasActive && (
        <button
          onClick={() => { resetFilters(); setSearch(''); }}
          className="px-3 py-2 text-xs rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 transition-colors"
        >
          Reset
        </button>
      )}

      {/* Active chips */}
      <div className="flex flex-wrap gap-1 ml-auto">
        {filters.regions.map(r => (
          <span key={r} className="flex items-center gap-1 px-2 py-0.5 bg-indigo-600/20 text-indigo-400 text-[10px] rounded-full border border-indigo-500/30">
            {r}
            <button onClick={() => setFilters({ regions: filters.regions.filter(x => x !== r) })} className="hover:text-white">×</button>
          </span>
        ))}
        {filters.categories.map(c => (
          <span key={c} className="flex items-center gap-1 px-2 py-0.5 bg-cyan-600/20 text-cyan-400 text-[10px] rounded-full border border-cyan-500/30">
            {c}
            <button onClick={() => setFilters({ categories: filters.categories.filter(x => x !== c) })} className="hover:text-white">×</button>
          </span>
        ))}
        {filters.segments.map(s => (
          <span key={s} className="flex items-center gap-1 px-2 py-0.5 bg-amber-600/20 text-amber-400 text-[10px] rounded-full border border-amber-500/30">
            {s}
            <button onClick={() => setFilters({ segments: filters.segments.filter(x => x !== s) })} className="hover:text-white">×</button>
          </span>
        ))}
        {filters.countries.map(c => (
          <span key={c} className="flex items-center gap-1 px-2 py-0.5 bg-emerald-600/20 text-emerald-400 text-[10px] rounded-full border border-emerald-500/30">
            {c}
            <button onClick={() => setFilters({ countries: filters.countries.filter(x => x !== c) })} className="hover:text-white">×</button>
          </span>
        ))}
      </div>
    </div>
  );
}
