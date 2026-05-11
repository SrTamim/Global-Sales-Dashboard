import { useState, useEffect } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { scaleSequential } from 'd3-scale';
import { interpolateBlues } from 'd3-scale-chromatic';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

// ISO 3166-1 numeric → name mapping (subset covering Global Superstore countries)
const NAME_TO_ISO: Record<string, number> = {
  'Afghanistan': 4, 'Albania': 8, 'Algeria': 12, 'Angola': 24, 'Argentina': 32,
  'Australia': 36, 'Austria': 40, 'Azerbaijan': 31, 'Bahrain': 48, 'Bangladesh': 50,
  'Belgium': 56, 'Bolivia': 68, 'Bosnia and Herzegovina': 70, 'Brazil': 76,
  'Bulgaria': 100, 'Cambodia': 116, 'Cameroon': 120, 'Canada': 124, 'Chile': 152,
  'China': 156, 'Colombia': 170, 'Costa Rica': 188, 'Croatia': 191, 'Cuba': 192,
  'Czech Republic': 203, 'Denmark': 208, 'Dominican Republic': 214, 'Ecuador': 218,
  'Egypt': 818, 'El Salvador': 222, 'Estonia': 233, 'Ethiopia': 231, 'Finland': 246,
  'France': 250, 'Germany': 276, 'Ghana': 288, 'Greece': 300, 'Guatemala': 320,
  'Haiti': 332, 'Honduras': 340, 'Hungary': 348, 'India': 356, 'Indonesia': 360,
  'Iran': 364, 'Iraq': 368, 'Ireland': 372, 'Israel': 376, 'Italy': 380,
  'Jamaica': 388, 'Japan': 392, 'Jordan': 400, 'Kazakhstan': 398, 'Kenya': 404,
  'Kuwait': 414, 'Latvia': 428, 'Lebanon': 422, 'Libya': 434, 'Lithuania': 440,
  'Malaysia': 458, 'Mexico': 484, 'Morocco': 504, 'Mozambique': 508, 'Myanmar': 104,
  'Nepal': 524, 'Netherlands': 528, 'New Zealand': 554, 'Nicaragua': 558,
  'Nigeria': 566, 'Norway': 578, 'Oman': 512, 'Pakistan': 586, 'Panama': 591,
  'Paraguay': 600, 'Peru': 604, 'Philippines': 608, 'Poland': 616, 'Portugal': 620,
  'Qatar': 634, 'Romania': 642, 'Russia': 643, 'Saudi Arabia': 682, 'Senegal': 686,
  'Singapore': 702, 'Slovakia': 703, 'Slovenia': 705, 'South Africa': 710,
  'South Korea': 410, 'Spain': 724, 'Sri Lanka': 144, 'Sudan': 729, 'Sweden': 752,
  'Switzerland': 756, 'Syria': 760, 'Tanzania': 834, 'Thailand': 764, 'Tunisia': 788,
  'Turkey': 792, 'Uganda': 800, 'Ukraine': 804, 'United Arab Emirates': 784,
  'United Kingdom': 826, 'United States': 840, 'Uruguay': 858, 'Uzbekistan': 860,
  'Venezuela': 862, 'Vietnam': 704, 'Yemen': 887, 'Zambia': 894, 'Zimbabwe': 716,
};

interface GeoRow { country: string; total_sales: number; total_profit: number }

export default function GeoMap() {
  const { queryString, setFilters, filters } = useFilters();
  const { data, loading, error } = useFetch<GeoRow[]>(
    `/api/charts/geo-sales?${queryString}`
  );
  const [tooltip, setTooltip] = useState<{ name: string; sales: number; x: number; y: number } | null>(null);

  const salesByIso: Record<number, { sales: number; country: string }> = {};
  let maxSales = 0;
  (data ?? []).forEach(d => {
    const iso = NAME_TO_ISO[d.country];
    const sales = parseFloat(String(d.total_sales));
    if (iso) { salesByIso[iso] = { sales, country: d.country }; }
    if (sales > maxSales) maxSales = sales;
  });

  const colorScale = scaleSequential(interpolateBlues).domain([0, maxSales || 1]);

  return (
    <ChartCard title="Sales by Country" chartType="Geo Map" loading={loading} error={error} className="relative">
      <div className="relative">
        <ComposableMap
          projectionConfig={{ scale: 130 }}
          style={{ width: '100%', height: '100%' }}
          height={300}
        >
          <ZoomableGroup>
            <Geographies geography={GEO_URL}>
              {({ geographies }) =>
                geographies.map(geo => {
                  const isoNum = parseInt(geo.id);
                  const entry  = salesByIso[isoNum];
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={entry ? colorScale(entry.sales) : '#1e293b'}
                      stroke="#0f172a"
                      strokeWidth={0.5}
                      style={{
                        default:  { outline: 'none' },
                        hover:    { outline: 'none', fill: entry ? '#818cf8' : '#334155', cursor: entry ? 'pointer' : 'default' },
                        pressed:  { outline: 'none' },
                      }}
                      onMouseEnter={(e) => {
                        if (entry) {
                          setTooltip({ name: entry.country, sales: entry.sales, x: e.clientX, y: e.clientY });
                        }
                      }}
                      onMouseLeave={() => setTooltip(null)}
                      onClick={() => {
                        if (!entry) return;
                        // Map country → region via data
                        const row = (data ?? []).find(d => d.country === entry.country);
                        if (row) {
                          // We don't have region in geo data, just highlight country by search
                          setFilters({ search: entry.country });
                        }
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        {tooltip && (
          <div
            className="fixed z-50 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-xs text-slate-200 shadow-xl pointer-events-none"
            style={{ left: tooltip.x + 12, top: tooltip.y - 40 }}
          >
            <div className="font-semibold">{tooltip.name}</div>
            <div className="text-indigo-400">Sales: ${tooltip.sales.toLocaleString()}</div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-2 justify-center text-[10px] text-slate-500 mt-1">
        <span>Low</span>
        <div
          className="w-24 h-2 rounded"
          style={{ background: 'linear-gradient(to right, #eff3ff, #084594)' }}
        />
        <span>High Sales</span>
        <span className="ml-2">· Click country to search</span>
      </div>
    </ChartCard>
  );
}
