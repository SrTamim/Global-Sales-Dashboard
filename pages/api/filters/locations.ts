import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    const [cities, countries] = await Promise.all([
      query<{ city: string }>('SELECT DISTINCT city FROM orders WHERE city IS NOT NULL ORDER BY city'),
      query<{ country: string }>('SELECT DISTINCT country FROM orders WHERE country IS NOT NULL ORDER BY country'),
    ]);
    res.json({
      cities:    cities.map(r => r.city),
      countries: countries.map(r => r.country),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
