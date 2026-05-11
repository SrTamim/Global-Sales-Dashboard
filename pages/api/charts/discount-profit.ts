import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);

    const rows = await query(
      `SELECT
         ROUND(discount::numeric * 100, 0)           AS discount_pct,
         ROUND(AVG(profit / NULLIF(sales,0))::numeric * 100, 2) AS avg_margin,
         ROUND(SUM(sales)::numeric, 2)               AS total_sales,
         ROUND(SUM(profit)::numeric, 2)              AS total_profit,
         COUNT(*)                                    AS order_count,
         category
       FROM orders
       ${where}
       GROUP BY discount_pct, category
       ORDER BY discount_pct`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
