import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);
    const n = Math.min(parseInt(req.query.n as string) || 15, 50);

    const rows = await query(
      `SELECT customer_name,
              segment,
              region,
              ROUND(SUM(sales)::numeric, 2)          AS total_sales,
              ROUND(SUM(profit)::numeric, 2)          AS total_profit,
              COUNT(DISTINCT order_id)               AS order_count,
              COUNT(DISTINCT DATE_TRUNC('year', order_date)) AS active_years,
              MIN(order_date)::text                  AS first_order,
              MAX(order_date)::text                  AS last_order,
              ROUND((SUM(profit)/NULLIF(SUM(sales),0)*100)::numeric, 1) AS margin_pct
       FROM orders
       ${where}
       GROUP BY customer_name, segment, region
       ORDER BY total_sales DESC
       LIMIT ${n}`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
