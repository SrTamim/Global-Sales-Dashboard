import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);
    const n = Math.min(parseInt(req.query.n as string) || 10, 50);

    const extraConditions: string[] = [];
    const extraValues: unknown[] = [...values];
    let idx = extraValues.length + 1;

    const products = req.query.product
      ? (Array.isArray(req.query.product) ? req.query.product : [req.query.product])
      : [];
    const countries = req.query.filterCountry
      ? (Array.isArray(req.query.filterCountry) ? req.query.filterCountry : [req.query.filterCountry])
      : [];

    if (products.length) {
      extraConditions.push(`product_name = ANY($${idx++})`);
      extraValues.push(products);
    }
    if (countries.length) {
      extraConditions.push(`country = ANY($${idx++})`);
      extraValues.push(countries);
    }

    let finalWhere = where;
    if (extraConditions.length) {
      finalWhere = where
        ? `${where} AND ${extraConditions.join(' AND ')}`
        : `WHERE ${extraConditions.join(' AND ')}`;
    }

    const rows = await query(
      `SELECT product_name AS name,
              ROUND(SUM(sales)::numeric, 2)  AS total_sales,
              ROUND(SUM(profit)::numeric, 2) AS total_profit
       FROM orders ${finalWhere}
       GROUP BY product_name
       ORDER BY total_sales DESC
       LIMIT ${n}`,
      extraValues
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
