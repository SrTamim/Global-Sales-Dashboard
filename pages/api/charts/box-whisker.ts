import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT category,
              ROUND(MIN(profit)::numeric, 2)::float                                              AS min_val,
              ROUND(PERCENTILE_CONT(0.10) WITHIN GROUP (ORDER BY profit)::numeric, 2)::float    AS p10,
              ROUND(PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY profit)::numeric, 2)::float    AS q1,
              ROUND(PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY profit)::numeric, 2)::float    AS median,
              ROUND(PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY profit)::numeric, 2)::float    AS q3,
              ROUND(PERCENTILE_CONT(0.90) WITHIN GROUP (ORDER BY profit)::numeric, 2)::float    AS p90,
              ROUND(MAX(profit)::numeric, 2)::float                                              AS max_val,
              COUNT(*)::int                                                                      AS row_count
       FROM orders ${where}
       GROUP BY category
       ORDER BY category`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
