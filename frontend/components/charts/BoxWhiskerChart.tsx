import {
  ComposedChart, Bar, XAxis, YAxis, CartesianGrid,
  ResponsiveContainer, Tooltip,
} from 'recharts';
import { useFilters } from '../../context/FiltersContext';
import { useFetch } from '../../hooks/useFetch';
import ChartCard from '../ChartCard';

interface BoxRow {
  category: string;
  min_val: number;
  p10: number;
  q1: number;
  median: number;
  q3: number;
  p90: number;
  max_val: number;
  row_count: number;
  spacer?: number;
  iqr?: number;
}

const CAT_COLORS: Record<string, string> = {
  Technology:        '#6366f1',
  Furniture:         '#f59e0b',
  'Office Supplies': '#06b6d4',
};

function fmt(v: number) {
  return v >= 1000 ? `$${(v / 1000).toFixed(0)}K` : `$${v.toFixed(0)}`;
}

function BoxShape(props: any) {
  const { x, y, width, height, payload } = props;
  if (!payload || height <= 0) return null;

  const iqr = (payload.q3 as number) - (payload.q1 as number);
  if (iqr <= 0) return null;

  const cx     = x + width / 2;
  const boxW   = Math.max(width * 0.55, 12);
  const ppu    = height / iqr; // pixels per dollar unit

  // y = pixel of q3 (top of IQR bar), y+height = pixel of q1 (bottom)
  const yMedian = y + (payload.q3 - payload.median) * ppu;
  const yP10    = (y + height) + (payload.q1 - payload.p10) * ppu;
  const yP90    = y - (payload.p90 - payload.q3) * ppu;

  const color = CAT_COLORS[payload.category as string] ?? '#8b5cf6';

  return (
    <g>
      {/* Whisker vertical line P10→P90 */}
      <line x1={cx} x2={cx} y1={yP90} y2={yP10} stroke="#94a3b8" strokeWidth={1.5} />
      {/* Whisker caps */}
      <line x1={cx - boxW * 0.2} x2={cx + boxW * 0.2} y1={yP90} y2={yP90} stroke="#94a3b8" strokeWidth={1.5} />
      <line x1={cx - boxW * 0.2} x2={cx + boxW * 0.2} y1={yP10} y2={yP10} stroke="#94a3b8" strokeWidth={1.5} />
      {/* IQR box */}
      <rect
        x={cx - boxW / 2} y={y}
        width={boxW} height={height}
        fill={color} fillOpacity={0.65}
        stroke={color} strokeWidth={1.5} rx={2}
      />
      {/* Median line */}
      <line
        x1={cx - boxW / 2} x2={cx + boxW / 2}
        y1={yMedian} y2={yMedian}
        stroke="#fff" strokeWidth={2.5}
      />
    </g>
  );
}

export default function BoxWhiskerChart() {
  const { queryString } = useFilters();
  const { data, loading, error } = useFetch<BoxRow[]>(
    `/api/charts/box-whisker?${queryString}`
  );

  const rows = (data ?? []).map(d => ({
    ...d,
    q1:     parseFloat(String(d.q1)),
    q3:     parseFloat(String(d.q3)),
    median: parseFloat(String(d.median)),
    p10:    parseFloat(String(d.p10)),
    p90:    parseFloat(String(d.p90)),
    max_val: parseFloat(String(d.max_val)),
    spacer: parseFloat(String(d.q1)),
    iqr:    parseFloat(String(d.q3)) - parseFloat(String(d.q1)),
  }));

  const globalMin = Math.min(...rows.map(r => r.p10), 0);
  const globalMax = Math.max(...rows.map(r => r.p90), 1);

  return (
    <ChartCard title="Order Profit Distribution by Category (Box & Whisker)" loading={loading} error={error}>
      <div style={{ marginBottom: 8, padding: '0 8px', fontSize: 11, color: '#64748b' }}>
        Profit per order · Box = Q1–Q3 (IQR) · White line = Median · Whiskers = P10–P90
      </div>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={rows} margin={{ top: 32, right: 32, left: 0, bottom: 8 }}>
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
            domain={[Math.floor(globalMin * 1.15), Math.ceil(globalMax * 1.15)]}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0]?.payload as BoxRow;
              return (
                <div style={{
                  background: '#1e293b', border: '1px solid #334155',
                  borderRadius: 8, padding: '8px 12px', fontSize: 12, color: '#e2e8f0',
                }}>
                  <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.category}</div>
                  <div>P90: {fmt(d.p90)}</div>
                  <div>Q3:  {fmt(d.q3)}</div>
                  <div style={{ color: '#fff', fontWeight: 600 }}>Median: {fmt(d.median)}</div>
                  <div>Q1:  {fmt(d.q1)}</div>
                  <div>P10: {fmt(d.p10)}</div>
                  <div style={{ marginTop: 4, color: '#64748b' }}>n = {d.row_count?.toLocaleString()}</div>
                </div>
              );
            }}
          />
          {/* Transparent spacer positions box at Q1 baseline */}
          <Bar dataKey="spacer" stackId="box" fill="transparent" isAnimationActive={false} legendType="none" />
          {/* IQR box drawn with custom shape */}
          <Bar dataKey="iqr" stackId="box" shape={BoxShape} isAnimationActive={false} legendType="none" />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
