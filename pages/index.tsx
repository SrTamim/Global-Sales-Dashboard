import dynamic from 'next/dynamic';
import { useFilters } from '../frontend/context/FiltersContext';
import { useFetch } from '../frontend/hooks/useFetch';
import type { KPIData } from '../frontend/types';
import KPICard from '../frontend/components/KPICard';
import FilterBar from '../frontend/components/FilterBar';

const SalesByCategoryChart    = dynamic(() => import('../frontend/components/charts/SalesByCategoryChart'),    { ssr: false });
const SegmentStackedBar       = dynamic(() => import('../frontend/components/charts/SegmentStackedBar'),       { ssr: false });
const SalesLineChart          = dynamic(() => import('../frontend/components/charts/SalesLineChart'),          { ssr: false });
const ProfitAreaChart         = dynamic(() => import('../frontend/components/charts/ProfitAreaChart'),         { ssr: false });
const CategoryPieChart        = dynamic(() => import('../frontend/components/charts/CategoryPieChart'),        { ssr: false });
const OrderHistogram          = dynamic(() => import('../frontend/components/charts/OrderHistogram'),          { ssr: false });
const ProfitHeatmap           = dynamic(() => import('../frontend/components/charts/ProfitHeatmap'),           { ssr: false });
const GeoMap                  = dynamic(() => import('../frontend/components/charts/GeoMap'),                  { ssr: false });
const TopNBarChart             = dynamic(() => import('../frontend/components/charts/TopNBarChart'),            { ssr: false });
const SalesMarginCombo        = dynamic(() => import('../frontend/components/charts/SalesMarginCombo'),         { ssr: false });
const YoYComparison           = dynamic(() => import('../frontend/components/charts/YoYComparison'),            { ssr: false });
const SegmentAreaChart        = dynamic(() => import('../frontend/components/charts/SegmentAreaChart'),          { ssr: false });
const TopProductsStackedBar   = dynamic(() => import('../frontend/components/charts/TopProductsStackedBar'),      { ssr: false });
const DiscountProfitScatter   = dynamic(() => import('../frontend/components/charts/DiscountProfitScatter'),      { ssr: false });
const SeasonalityHeatmap      = dynamic(() => import('../frontend/components/charts/SeasonalityHeatmap'),         { ssr: false });

function fmt(v: number, prefix = '$') {
  if (v >= 1_000_000) return `${prefix}${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000)     return `${prefix}${(v / 1_000).toFixed(1)}K`;
  return `${prefix}${v.toFixed(0)}`;
}

export default function Dashboard() {
  const { queryString } = useFilters();
  const { data: kpi, loading: kpiLoading } = useFetch<KPIData>(
    `/api/kpi?${queryString}`
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight">
              Global Sales Dashboard
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">Global Superstore · Interactive Analytics</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-6 space-y-6">
        {/* KPI Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          <KPICard
            title="Total Sales"
            value={kpiLoading ? '—' : fmt(kpi?.totalSales ?? 0)}
            icon="💰"
            color="indigo"
          />
          <KPICard
            title="Total Profit"
            value={kpiLoading ? '—' : fmt(kpi?.totalProfit ?? 0)}
            icon="📈"
            color="emerald"
          />
          <KPICard
            title="Profit Margin"
            value={kpiLoading ? '—' : `${(kpi?.profitMargin ?? 0).toFixed(1)}%`}
            icon="🎯"
            color="amber"
          />
          <KPICard
            title="Total Orders"
            value={kpiLoading ? '—' : (kpi?.totalOrders ?? 0).toLocaleString()}
            icon="📦"
            color="cyan"
          />
          <KPICard
            title="Customers"
            value={kpiLoading ? '—' : (kpi?.totalCustomers ?? 0).toLocaleString()}
            icon="👥"
            color="rose"
          />
          <KPICard
            title="Products"
            value={kpiLoading ? '—' : (kpi?.totalProducts ?? 0).toLocaleString()}
            icon="🏷️"
            color="indigo"
          />
        </div>

        {/* Filter Bar */}
        <FilterBar />

        {/* Charts — 1 per row */}
        <SalesByCategoryChart />
        <SegmentStackedBar />
        <CategoryPieChart />
        <SalesLineChart />
        <ProfitAreaChart />
        <OrderHistogram />
        <ProfitHeatmap />
        <GeoMap />

        {/* Top N by Sales */}
        <TopNBarChart initialMetric="sales" />

        {/* Top Products — Sales & Profit Stacked */}
        <TopProductsStackedBar />

        {/* Advanced Charts */}
        <SalesMarginCombo />
        <YoYComparison />

        {/* Distribution & Relationship Charts */}
        <SegmentAreaChart />

        {/* Business Decision Charts */}
        <SeasonalityHeatmap />
        <DiscountProfitScatter />
      </main>

      <footer className="border-t border-slate-700 mt-8 py-4 text-center text-xs text-slate-500">
        Global Sales Dashboard · Global Superstore Dataset · Built with Next.js + Recharts + PostgreSQL
      </footer>
    </div>
  );
}
