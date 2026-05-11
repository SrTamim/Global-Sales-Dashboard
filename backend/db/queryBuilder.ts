import type { NextApiRequest } from 'next';

export interface FilterParams {
  startDate?: string;
  endDate?: string;
  regions?: string[];
  categories?: string[];
  segments?: string[];
  countries?: string[];
  search?: string;
}

export function parseFilters(req: NextApiRequest): FilterParams {
  const { startDate, endDate, region, category, segment, country, search } = req.query;
  return {
    startDate: typeof startDate === 'string' ? startDate : undefined,
    endDate: typeof endDate === 'string' ? endDate : undefined,
    regions: region ? (Array.isArray(region) ? region : [region]) : undefined,
    categories: category ? (Array.isArray(category) ? category : [category]) : undefined,
    segments: segment ? (Array.isArray(segment) ? segment : [segment]) : undefined,
    countries: country ? (Array.isArray(country) ? country : [country]) : undefined,
    search: typeof search === 'string' ? search : undefined,
  };
}

export function buildWhereClause(params: FilterParams): { where: string; values: unknown[] } {
  const conditions: string[] = [];
  const values: unknown[] = [];
  let idx = 1;

  if (params.startDate) {
    conditions.push(`order_date >= $${idx++}`);
    values.push(params.startDate);
  }
  if (params.endDate) {
    conditions.push(`order_date <= $${idx++}`);
    values.push(params.endDate);
  }
  if (params.regions?.length) {
    conditions.push(`region = ANY($${idx++})`);
    values.push(params.regions);
  }
  if (params.categories?.length) {
    conditions.push(`category = ANY($${idx++})`);
    values.push(params.categories);
  }
  if (params.segments?.length) {
    conditions.push(`segment = ANY($${idx++})`);
    values.push(params.segments);
  }
  if (params.countries?.length) {
    conditions.push(`country = ANY($${idx++})`);
    values.push(params.countries);
  }
  if (params.search) {
    conditions.push(`(product_name ILIKE $${idx} OR customer_name ILIKE $${idx})`);
    values.push(`%${params.search}%`);
    idx++;
  }

  const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  return { where, values };
}
