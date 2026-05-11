export interface Filters {
  startDate: string;
  endDate: string;
  regions: string[];
  categories: string[];
  segments: string[];
  countries: string[];
  search: string;
  topN: number;
  topNType: 'products' | 'customers';
}

export interface KPIData {
  totalSales: number;
  totalProfit: number;
  profitMargin: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  salesTrend: number;
  profitTrend: number;
  marginTrend: number;
}

export interface CategorySales {
  category: string;
  total_sales: number;
  total_profit: number;
}

export interface SegmentSales {
  category: string;
  segment: string;
  total_sales: number;
}

export interface TimeSeriesPoint {
  month: string;
  total_sales: number;
  total_profit: number;
}

export interface CategoryShare {
  category: string;
  total_sales: number;
  percentage: number;
}

export interface HistogramBin {
  bucket: string;
  count: number;
  bucket_id: number;
}

export interface HeatmapCell {
  region: string;
  category: string;
  profit: number;
}

export interface ScatterPoint {
  order_id: string;
  total_sales: number;
  total_profit: number;
  category: string;
}

export interface GeoSales {
  country: string;
  total_sales: number;
  total_profit: number;
}

export interface TopNItem {
  name: string;
  total_sales: number;
  total_profit: number;
  order_count: number;
}

export interface FilterOptions {
  regions: string[];
  categories: string[];
  segments: string[];
  countries: string[];
  minDate: string;
  maxDate: string;
}
