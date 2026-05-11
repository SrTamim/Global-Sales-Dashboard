import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);

    const rows = await query(
      `SELECT EXTRACT(YEAR  FROM order_date)::int AS year,
              EXTRACT(MONTH FROM order_date)::int AS month,
              ROUND(SUM(sales)::numeric, 2)        AS total_sales,
              ROUND(SUM(profit)::numeric, 2)       AS total_profit,
              COUNT(DISTINCT order_id)             AS order_count
       FROM orders
       ${where}
       GROUP BY year, month
       ORDER BY year, month`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
