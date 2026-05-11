import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);

    const rows = await query(
      `SELECT ship_mode,
              ROUND(AVG(profit / NULLIF(sales,0) * 100)::numeric, 2) AS avg_margin_pct,
              ROUND(AVG(shipping_cost)::numeric, 2)                  AS avg_shipping_cost,
              ROUND(SUM(sales)::numeric, 2)                          AS total_sales,
              ROUND(SUM(profit)::numeric, 2)                         AS total_profit,
              ROUND(SUM(shipping_cost)::numeric, 2)                  AS total_shipping_cost,
              COUNT(DISTINCT order_id)                               AS order_count
       FROM orders
       ${where}
       GROUP BY ship_mode
       ORDER BY avg_margin_pct DESC`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
