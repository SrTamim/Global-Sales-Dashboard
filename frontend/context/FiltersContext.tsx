import { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import type { Filters } from '../types';

const DEFAULT_FILTERS: Filters = {
  startDate:  '2019-01-01',
  endDate:    '2022-12-31',
  regions:    [],
  categories: [],
  segments:   [],
  countries:  [],
  search:     '',
  topN:       10,
  topNType:   'products',
};

interface FiltersContextType {
  filters: Filters;
  setFilters: (f: Partial<Filters>) => void;
  resetFilters: () => void;
  queryString: string;
}

const Ctx = createContext<FiltersContextType>({
  filters:      DEFAULT_FILTERS,
  setFilters:   () => {},
  resetFilters: () => {},
  queryString:  '',
});

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [filters, setAll] = useState<Filters>(DEFAULT_FILTERS);

  const setFilters = (patch: Partial<Filters>) =>
    setAll(prev => ({ ...prev, ...patch }));

  const resetFilters = () => setAll(DEFAULT_FILTERS);

  const queryString = useMemo(() => {
    const p = new URLSearchParams();
    if (filters.startDate) p.set('startDate', filters.startDate);
    if (filters.endDate)   p.set('endDate',   filters.endDate);
    filters.regions.forEach(r    => p.append('region',   r));
    filters.categories.forEach(c => p.append('category', c));
    filters.segments.forEach(s   => p.append('segment',  s));
    filters.countries.forEach(c  => p.append('country',  c));
    if (filters.search) p.set('search', filters.search);
    return p.toString();
  }, [filters]);

  return (
    <Ctx.Provider value={{ filters, setFilters, resetFilters, queryString }}>
      {children}
    </Ctx.Provider>
  );
}

export const useFilters = () => useContext(Ctx);
