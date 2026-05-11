import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT TO_CHAR(DATE_TRUNC('month', order_date), 'YYYY-MM') AS month,
              ROUND(SUM(sales)::numeric, 2)::float AS total_sales,
              ROUND(
                (CASE WHEN SUM(sales) > 0 THEN SUM(profit) / SUM(sales) * 100 ELSE 0 END)::numeric, 2
              )::float AS margin_pct
       FROM orders ${where}
       GROUP BY DATE_TRUNC('month', order_date)
       ORDER BY month`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
