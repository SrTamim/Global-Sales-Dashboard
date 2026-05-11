import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT TO_CHAR(DATE_TRUNC('month', order_date), 'YYYY-MM') AS month,
              segment,
              ROUND(SUM(sales)::numeric, 2)::float AS total_sales
       FROM orders ${where}
       GROUP BY month, segment
       ORDER BY month, segment`,
      values
    );

    // Pivot to {month, Consumer, Corporate, 'Home Office'}
    const map = new Map<string, Record<string, number | string>>();
    for (const row of rows as Array<{ month: string; segment: string; total_sales: number }>) {
      if (!map.has(row.month)) map.set(row.month, { month: row.month });
      map.get(row.month)![row.segment] = row.total_sales;
    }
    res.json([...map.values()]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
