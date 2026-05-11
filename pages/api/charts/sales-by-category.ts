import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT category,
              ROUND(SUM(sales)::numeric, 2)  AS total_sales,
              ROUND(SUM(profit)::numeric, 2) AS total_profit
       FROM orders ${where}
       GROUP BY category
       ORDER BY total_sales DESC`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
