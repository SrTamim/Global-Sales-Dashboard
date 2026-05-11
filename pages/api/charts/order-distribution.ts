import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `WITH b AS (
         SELECT sales,
           CASE
             WHEN sales <    50 THEN 1 WHEN sales <   100 THEN 2
             WHEN sales <   200 THEN 3 WHEN sales <   500 THEN 4
             WHEN sales <  1000 THEN 5 WHEN sales <  2000 THEN 6
             WHEN sales <  5000 THEN 7 ELSE 8
           END AS bid,
           CASE
             WHEN sales <    50 THEN '< $50'    WHEN sales <   100 THEN '$50â€“100'
             WHEN sales <   200 THEN '$100â€“200'  WHEN sales <   500 THEN '$200â€“500'
             WHEN sales <  1000 THEN '$500â€“1K'   WHEN sales <  2000 THEN '$1Kâ€“2K'
             WHEN sales <  5000 THEN '$2Kâ€“5K'    ELSE '> $5K'
           END AS bucket
         FROM orders ${where}
       )
       SELECT bucket, bid, COUNT(*) AS count
       FROM b GROUP BY bucket, bid ORDER BY bid`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
