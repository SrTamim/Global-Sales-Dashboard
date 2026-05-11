import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../../backend/db/queryBuilder';

const NUM_BINS = 25;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const { where, values } = buildWhereClause(parseFilters(req));
    const rows = await query(
      `SELECT category, profit::float AS profit
       FROM orders ${where}
       ORDER BY category, profit`,
      values
    );

    const byCategory: Record<string, number[]> = {};
    for (const row of rows as Array<{ category: string; profit: number }>) {
      if (!byCategory[row.category]) byCategory[row.category] = [];
      byCategory[row.category].push(parseFloat(String(row.profit)));
    }

    const allSales = Object.values(byCategory).flat();
    if (allSales.length === 0) return res.json([]);

    const globalMin = Math.min(...allSales);
    const globalMax = Math.max(...allSales) + 0.01;
    const binWidth = (globalMax - globalMin) / NUM_BINS;

    const result = Object.entries(byCategory).map(([category, sales]) => {
      const bins = Array.from({ length: NUM_BINS }, (_, i) => ({
        bin_id: i + 1,
        bin_center: globalMin + (i + 0.5) * binWidth,
        freq: 0,
        density: 0,
      }));

      for (const s of sales) {
        const idx = Math.min(Math.floor((s - globalMin) / binWidth), NUM_BINS - 1);
        bins[idx].freq++;
      }

      const maxFreq = Math.max(...bins.map(b => b.freq), 1);
      bins.forEach(b => { b.density = b.freq / maxFreq; });

      const sorted = [...sales].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const median = sorted.length % 2 === 0
        ? (sorted[mid - 1] + sorted[mid]) / 2
        : sorted[mid];

      return { category, total: sales.length, median, globalMin, globalMax, bins };
    });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
