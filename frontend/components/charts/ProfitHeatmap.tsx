import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface Cell { region: string; category: string; profit: number | string }

function profitColor(value: number, min: number, max: number): string {
  if (min === max) return '#334155';
  const t = (value - min) / (max - min); // 0→1
  if (t < 0.5) {
    const r = 239;
    const g = Math.round(68 + (2 * t) * (161 - 68));
    const b = Math.round(68 + (2 * t) * (76 - 68));
    return `rgb(${r},${g},${b})`;
  } else {
    const s = (t - 0.5) * 2;
    const r = Math.round(239 + s * (16 - 239));
    const g = Math.round(161 + s * (185 - 161));
    const b = Math.round(76 + s * (129 - 76));
    return `rgb(${r},${g},${b})`;
  }
}

export default function ProfitHeatmap() {
  const { queryString, setFilters, filters } = useFilters();
  const { data, loading, error } = useFetch<Cell[]>(
    `/api/charts/profit-heatmap?${queryString}`
  );

  if (loading || error || !data?.length) {
    return <ChartCard title="Profit Heatmap (Region × Category)" chartType="Heatmap" loading={loading} error={error}><div className="min-h-[200px]" /></ChartCard>;
  }

  const categories = [...new Set(data.map(d => d.category))].sort();
  const regions    = [...new Set(data.map(d => d.region))].sort();
  const profits    = data.map(d => parseFloat(String(d.profit)));
  const minP = Math.min(...profits);
  const maxP = Math.max(...profits);

  // lookup map
  const lookup: Record<string, number> = {};
  data.forEach(d => { lookup[`${d.region}|${d.category}`] = parseFloat(String(d.profit)); });

  const cellW = 88;
  const cellH = 32;
  const labelW = 140;
  const headerH = 36;
  const svgW = labelW + categories.length * cellW + 16;
  const svgH = headerH + regions.length * cellH + 8;

  function fmtP(v: number) {
    return v >= 0
      ? `$${Math.abs(v) >= 1000 ? (v / 1000).toFixed(1) + 'K' : v.toFixed(0)}`
      : `-$${Math.abs(v) >= 1000 ? (Math.abs(v) / 1000).toFixed(1) + 'K' : Math.abs(v).toFixed(0)}`;
  }

  return (
    <ChartCard title="Profit Heatmap (Region × Category)" chartType="Heatmap" className="overflow-hidden">
      <div className="overflow-x-auto">
        <svg width={svgW} height={svgH}>
          {/* Column headers */}
          {categories.map((cat, ci) => (
            <text
              key={cat}
              x={labelW + ci * cellW + cellW / 2}
              y={headerH - 8}
              textAnchor="middle"
              fontSize={11}
              fill="#94a3b8"
              fontWeight={600}
            >
              {cat}
            </text>
          ))}

          {regions.map((region, ri) => (
            <g key={region}>
              {/* Row label */}
              <text
                x={labelW - 6}
                y={headerH + ri * cellH + cellH / 2 + 4}
                textAnchor="end"
                fontSize={10}
                fill={filters.regions.includes(region) ? '#a5b4fc' : '#64748b'}
                cursor="pointer"
                onClick={() => {
                  if (filters.regions.includes(region)) {
                    setFilters({ regions: filters.regions.filter(r => r !== region) });
                  } else {
                    setFilters({ regions: [...filters.regions, region] });
                  }
                }}
              >
                {region.length > 16 ? region.slice(0, 15) + '…' : region}
              </text>

              {/* Cells */}
              {categories.map((cat, ci) => {
                const val = lookup[`${region}|${cat}`] ?? 0;
                const fill = profitColor(val, minP, maxP);
                const textColor = Math.abs(val) > Math.abs(maxP) * 0.5 ? '#fff' : '#e2e8f0';
                return (
                  <g key={cat}>
                    <rect
                      x={labelW + ci * cellW + 1}
                      y={headerH + ri * cellH + 1}
                      width={cellW - 2}
                      height={cellH - 2}
                      fill={fill}
                      rx={4}
                      opacity={0.85}
                    />
                    <text
                      x={labelW + ci * cellW + cellW / 2}
                      y={headerH + ri * cellH + cellH / 2 + 4}
                      textAnchor="middle"
                      fontSize={9}
                      fill={textColor}
                      fontWeight={500}
                    >
                      {fmtP(val)}
                    </text>
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      </div>
      <div className="flex items-center gap-2 text-[10px] text-slate-500 justify-center mt-1">
        <span className="w-3 h-3 rounded" style={{ background: 'rgb(239,68,68)' }} /> Loss
        <span className="w-3 h-3 rounded" style={{ background: 'rgb(16,185,129)' }} /> Profit
        <span className="ml-2">Click region label to filter</span>
      </div>
    </ChartCard>
  );
}
