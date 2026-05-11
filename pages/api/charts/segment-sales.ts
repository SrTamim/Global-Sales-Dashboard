import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT category, segment,
              ROUND(SUM(sales)::numeric, 2) AS total_sales
       FROM orders ${where}
       GROUP BY category, segment
       ORDER BY category, segment`,
      values
    );

    // Pivot: [{category, Consumer, Corporate, "Home Office"}]
    const cats: Record<string, Record<string, number>> = {};
    for (const r of rows as Array<{ category: string; segment: string; total_sales: string }>) {
      if (!cats[r.category]) cats[r.category] = {};
      cats[r.category][r.segment] = parseFloat(r.total_sales);
    }

    const result = Object.entries(cats).map(([category, segs]) => ({ category, ...segs }));
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
