import {
  ComposedChart, Bar, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer, Tooltip,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface ViolinBin {
  bin_id: number;
  bin_center: number;
  freq: number;
  density: number;
}

interface ViolinRow {
  category: string;
  total: number;
  median: number;
  globalMin: number;
  globalMax: number;
  bins: ViolinBin[];
  _plotVal?: number;
}

const CAT_COLORS: Record<string, string> = {
  Technology:        '#6366f1',
  Furniture:         '#f59e0b',
  'Office Supplies': '#06b6d4',
};

function fmt(v: number) {
  return v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v.toFixed(0)}`;
}

function ViolinShape(props: any) {
  const { x = 0, y = 0, width = 0, height = 0, payload } = props as {
    x: number; y: number; width: number; height: number; payload: ViolinRow;
  };

  if (!payload?.bins || height <= 0 || !payload.globalMax) return null;

  const { globalMin, globalMax, bins, median, category } = payload;
  const cx      = x + width / 2;
  const maxHalf = Math.max(width * 0.42, 14);
  const range   = globalMax - globalMin || 1;

  // Linear scale: domain [globalMin, globalMax] mapped to pixel range [y+height (bottom), y (top)]
  const pixelOf = (val: number) => (y + height) - ((val - globalMin) / range) * height;

  const rightPts = bins.map(b => ({
    px: cx + b.density * maxHalf,
    py: pixelOf(b.bin_center),
  }));
  const leftPts = [...rightPts].reverse().map(p => ({
    px: cx - (p.px - cx),
    py: p.py,
  }));

  const allPts = [...rightPts, ...leftPts];
  const d = allPts.map((p, i) =>
    `${i === 0 ? 'M' : 'L'} ${p.px.toFixed(1)} ${p.py.toFixed(1)}`
  ).join(' ') + ' Z';

  const color   = CAT_COLORS[category] ?? '#8b5cf6';
  const yMedian = pixelOf(median);

  return (
    <g>
      <path d={d} fill={color} fillOpacity={0.4} stroke={color} strokeWidth={1.5} />
      {/* Median line */}
      <line
        x1={cx - maxHalf * 0.35} x2={cx + maxHalf * 0.35}
        y1={yMedian} y2={yMedian}
        stroke="#fff" strokeWidth={2.5}
      />
    </g>
  );
}

export default function ViolinPlot() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<ViolinRow[]>(
    `/api/charts/violin?${queryString}`
  );

  const globalMax  = data?.[0]?.globalMax ?? 0;
  const globalMin  = data?.[0]?.globalMin ?? 0;
  const chartData  = (data ?? []).map(d => ({ ...d, _plotVal: globalMax }));

  return (
    <ChartCard title="Order Profit Distribution by Category (Violin Plot)" loading={loading} error={error}>
      <div style={{ marginBottom: 8, padding: '0 8px', fontSize: 11, color: '#64748b' }}>
        Profit per order · Width = density at that profit value · White line = Median
      </div>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={chartData} margin={{ top: 16, right: 32, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis
            dataKey="category"
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            axisLine={{ stroke: '#475569' }}
          />
          <YAxis
            tickFormatter={fmt}
            tick={{ fill: '#94a3b8', fontSize: 10 }}
            width={56}
            domain={[globalMin, globalMax > 0 ? globalMax : 'auto']}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0]?.payload as ViolinRow;
              return (
                <div style={{
                  background: '#1e293b', border: '1px solid #334155',
                  borderRadius: 8, padding: '8px 12px', fontSize: 12, color: '#e2e8f0',
                }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.category}</div>
                  <div>Median: {fmt(d.median)}</div>
                  <div style={{ color: '#64748b' }}>n = {d.total?.toLocaleString()}</div>
                </div>
              );
            }}
          />
          {/* Full-height transparent bar establishes the Y scale per category */}
          <Bar
            dataKey="_plotVal"
            shape={ViolinShape}
            isAnimationActive={false}
            legendType="none"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
