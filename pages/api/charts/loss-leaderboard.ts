import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);
    const n = Math.min(parseInt(req.query.n as string) || 15, 50);
    const dim = req.query.dim === 'subcategory' ? 'sub_category'
              : req.query.dim === 'customer'    ? 'customer_name'
              : 'product_name';

    const rows = await query(
      `SELECT ${dim}                               AS name,
              ROUND(SUM(profit)::numeric, 2)       AS total_profit,
              ROUND(SUM(sales)::numeric, 2)        AS total_sales,
              COUNT(DISTINCT order_id)             AS order_count,
              ROUND((SUM(profit)/NULLIF(SUM(sales),0)*100)::numeric, 1) AS margin_pct
       FROM orders
       ${where}
       GROUP BY ${dim}
       HAVING SUM(profit) < 0
       ORDER BY total_profit ASC
       LIMIT ${n}`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
