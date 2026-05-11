import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT customer_id,
              MAX(segment)                                                          AS segment,
              COUNT(DISTINCT order_id)::int                                         AS order_count,
              ROUND((SUM(sales) / NULLIF(COUNT(DISTINCT order_id), 0))::numeric, 2)::float
                                                                                    AS avg_order_value,
              ROUND(SUM(profit)::numeric, 2)::float                                AS total_profit
       FROM orders ${where}
       GROUP BY customer_id
       ORDER BY total_profit DESC`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
