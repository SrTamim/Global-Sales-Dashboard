import clsx from 'clsx';

interface Props {
  title:   string;
  value:   string;
  trend?:  number;
  sub?:    string;
  icon:    string;
  color:   'indigo' | 'emerald' | 'amber' | 'cyan' | 'rose';
}

const colorMap = {
  indigo:  { bg: 'bg-indigo-500/10',  text: 'text-indigo-400',  border: 'border-indigo-500/20' },
  emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
  amber:   { bg: 'bg-amber-500/10',   text: 'text-amber-400',   border: 'border-amber-500/20' },
  cyan:    { bg: 'bg-cyan-500/10',    text: 'text-cyan-400',    border: 'border-cyan-500/20' },
  rose:    { bg: 'bg-rose-500/10',    text: 'text-rose-400',    border: 'border-rose-500/20' },
};

export default function KPICard({ title, value, trend, sub, icon, color }: Props) {
  const c = colorMap[color];

  return (
    <div className={clsx('rounded-xl border p-5 flex flex-col gap-3', c.bg, c.border)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">{title}</span>
        <span className={clsx('text-xl', c.text)}>{icon}</span>
      </div>

      <div className={clsx('text-3xl font-bold', c.text)}>{value}</div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        {sub && <span>{sub}</span>}
        {trend !== undefined && (
          <span className={clsx('font-semibold', trend >= 0 ? 'text-emerald-400' : 'text-rose-400')}>
            {trend >= 0 ? '▲' : '▼'} {Math.abs(trend).toFixed(1)}%
          </span>
        )}
      </div>
    </div>
  );
}
