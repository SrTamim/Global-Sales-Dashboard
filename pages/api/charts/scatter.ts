import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT order_id,
              ROUND(SUM(sales)::numeric, 2)  AS total_sales,
              ROUND(SUM(profit)::numeric, 2) AS total_profit,
              MAX(category) AS category
       FROM orders ${where}
       GROUP BY order_id
       ORDER BY RANDOM()
       LIMIT 600`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
