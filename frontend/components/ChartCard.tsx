import { ReactNode } from 'react';
import clsx from 'clsx';

interface Props {
  title:     string;
  children:  ReactNode;
  loading?:  boolean;
  error?:    string | null;
  className?: string;
  actions?:  ReactNode;
  chartType?: string;
}

export default function ChartCard({ title, children, loading, error, className, actions, chartType }: Props) {
  return (
    <div className={clsx('bg-slate-800 border border-slate-700 rounded-xl p-5 flex flex-col gap-4', className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-white tracking-wide">{title}</h3>
          {chartType && (
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-700 text-slate-400 border border-slate-600">
              {chartType}
            </span>
          )}
        </div>
        {actions && <div>{actions}</div>}
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center min-h-[200px]">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : error ? (
        <div className="flex-1 flex items-center justify-center min-h-[200px] text-rose-400 text-sm">
          {error}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
