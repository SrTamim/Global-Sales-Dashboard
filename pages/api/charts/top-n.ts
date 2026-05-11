import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);
    const n = Math.min(parseInt(req.query.n as string) || 10, 50);
    const typeMap: Record<string, string> = {
      products:    'product_name',
      subcategory: 'sub_category',
      city:        'city',
      country:     'country',
    };
    const col = typeMap[req.query.type as string] ?? 'product_name';
    const metric   = req.query.metric === 'profit' ? 'profit' : 'sales';
    const orderCol = metric === 'profit' ? 'total_profit' : 'total_sales';

    const rows = await query(
      `SELECT ${col} AS name,
              ROUND(SUM(sales)::numeric, 2)  AS total_sales,
              ROUND(SUM(profit)::numeric, 2) AS total_profit,
              COUNT(DISTINCT order_id)       AS order_count
       FROM orders ${where}
       GROUP BY ${col}
       ORDER BY ${orderCol} DESC
       LIMIT ${n}`,
      values
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
