import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    const [regions, categories, segments, countries, dates] = await Promise.all([
      query<{ region: string }>('SELECT DISTINCT region FROM orders WHERE region IS NOT NULL ORDER BY region'),
      query<{ category: string }>('SELECT DISTINCT category FROM orders WHERE category IS NOT NULL ORDER BY category'),
      query<{ segment: string }>('SELECT DISTINCT segment FROM orders WHERE segment IS NOT NULL ORDER BY segment'),
      query<{ country: string }>('SELECT DISTINCT country FROM orders WHERE country IS NOT NULL ORDER BY country'),
      query<{ min_date: string; max_date: string }>('SELECT MIN(order_date)::text AS min_date, MAX(order_date)::text AS max_date FROM orders'),
    ]);

    res.json({
      regions:    regions.map(r => r.region),
      categories: categories.map(c => c.category),
      segments:   segments.map(s => s.segment),
      countries:  countries.map(c => c.country),
      minDate:    dates[0]?.min_date ?? '2019-01-01',
      maxDate:    dates[0]?.max_date ?? '2022-12-31',
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
