import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query<{ category: string; total_sales: string }>(
      `SELECT category, ROUND(SUM(sales)::numeric, 2) AS total_sales
       FROM orders ${where}
       GROUP BY category
       ORDER BY total_sales DESC`,
      values
    );

    const total = rows.reduce((s, r) => s + parseFloat(r.total_sales), 0);
    const result = rows.map(r => ({
      category:    r.category,
      total_sales: parseFloat(r.total_sales),
      percentage:  total > 0 ? Math.round((parseFloat(r.total_sales) / total) * 1000) / 10 : 0,
    }));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
