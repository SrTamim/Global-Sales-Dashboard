import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);
    const n = Math.min(parseInt(req.query.n as string) || 10, 50);

    const locationType  = req.query.locationType === 'city' ? 'city' : 'country';
    const locationValue = typeof req.query.locationValue === 'string' ? req.query.locationValue : '';

    let finalWhere  = where;
    const finalValues: unknown[] = [...values];

    if (locationValue) {
      const idx = finalValues.length + 1;
      finalWhere = finalWhere
        ? `${finalWhere} AND ${locationType} = $${idx}`
        : `WHERE ${locationType} = $${idx}`;
      finalValues.push(locationValue);
    }

    const rows = await query(
      `SELECT product_name AS name,
              ROUND(SUM(sales)::numeric, 2)  AS total_sales,
              ROUND(SUM(profit)::numeric, 2) AS total_profit,
              COUNT(DISTINCT order_id)       AS order_count
       FROM orders ${finalWhere}
       GROUP BY product_name
       ORDER BY total_sales DESC
       LIMIT ${n}`,
      finalValues
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
