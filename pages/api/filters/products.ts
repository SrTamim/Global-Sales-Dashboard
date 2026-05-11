import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    const rows = await query<{ product_name: string }>(
      'SELECT DISTINCT product_name FROM orders WHERE product_name IS NOT NULL ORDER BY product_name'
    );
    res.json(rows.map(r => r.product_name));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
