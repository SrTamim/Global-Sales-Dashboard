import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

const MONTH_LABELS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query<{ year: number; month_num: number; total_sales: number }>(
      `SELECT EXTRACT(YEAR FROM order_date)::int  AS year,
              EXTRACT(MONTH FROM order_date)::int AS month_num,
              ROUND(SUM(sales)::numeric, 2)::float AS total_sales
       FROM orders ${where}
       GROUP BY year, month_num
       ORDER BY month_num, year`,
      values
    );

    const years = [...new Set(rows.map(r => Number(r.year)))].sort();
    const byMonth: Record<number, Record<string, number>> = {};
    for (const r of rows) {
      const m = Number(r.month_num);
      if (!byMonth[m]) byMonth[m] = {};
      byMonth[m][String(Number(r.year))] = Number(r.total_sales);
    }

    const chartData = MONTH_LABELS.map((label, idx) => ({
      month: label,
      ...(byMonth[idx + 1] ?? {}),
    })).filter(m => Object.keys(m).length > 1);

    res.json({ chartData, years });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
