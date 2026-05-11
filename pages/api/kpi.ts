import type { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../backend/db/db';
import { parseFilters, buildWhereClause } from '../../backend/db/queryBuilder';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const filters = parseFilters(req);
    const { where, values } = buildWhereClause(filters);

    const sql = `
      SELECT
        COALESCE(SUM(sales), 0)   AS total_sales,
        COALESCE(SUM(profit), 0)  AS total_profit,
        CASE WHEN SUM(sales) > 0
          THEN SUM(profit) / SUM(sales) * 100
          ELSE 0
        END AS profit_margin,
        COUNT(DISTINCT order_id)      AS total_orders,
        COUNT(DISTINCT customer_id)   AS total_customers,
        COUNT(DISTINCT product_name)  AS total_products
      FROM orders ${where}
    `;

    const [curr] = await query<Record<string, string>>(sql, values);

    // Previous period trend: same interval shifted back
    let salesTrend = 0, profitTrend = 0, marginTrend = 0;
    if (filters.startDate && filters.endDate) {
      const start = new Date(filters.startDate);
      const end = new Date(filters.endDate);
      const days = Math.round((end.getTime() - start.getTime()) / 86400000);
      const prevEnd = new Date(start);
      prevEnd.setDate(prevEnd.getDate() - 1);
      const prevStart = new Date(prevEnd);
      prevStart.setDate(prevStart.getDate() - days);

      const prevFilters = {
        ...filters,
        startDate: prevStart.toISOString().split('T')[0],
        endDate: prevEnd.toISOString().split('T')[0],
      };
      const prev = buildWhereClause(prevFilters);
      const [prevData] = await query<Record<string, string>>(
        `SELECT COALESCE(SUM(sales),0) AS total_sales, COALESCE(SUM(profit),0) AS total_profit,
         CASE WHEN SUM(sales)>0 THEN SUM(profit)/SUM(sales)*100 ELSE 0 END AS profit_margin
         FROM orders ${prev.where}`,
        prev.values
      );

      const pSales = parseFloat(prevData.total_sales) || 0;
      const pProfit = parseFloat(prevData.total_profit) || 0;
      const pMargin = parseFloat(prevData.profit_margin) || 0;
      const cSales = parseFloat(curr.total_sales);
      const cProfit = parseFloat(curr.total_profit);
      const cMargin = parseFloat(curr.profit_margin);

      const cap = (v: number) => Math.max(-999.9, Math.min(999.9, v));
      salesTrend  = pSales  ? cap(((cSales  - pSales)  / Math.abs(pSales))  * 100) : 0;
      profitTrend = pProfit ? cap(((cProfit - pProfit) / Math.abs(pProfit)) * 100) : 0;
      marginTrend = pMargin ? cMargin - pMargin : 0;
    }

    res.json({
      totalSales:      parseFloat(curr.total_sales),
      totalProfit:     parseFloat(curr.total_profit),
      profitMargin:    parseFloat(curr.profit_margin),
      totalOrders:     parseInt(curr.total_orders),
      totalCustomers:  parseInt(curr.total_customers),
      totalProducts:   parseInt(curr.total_products),
      salesTrend,
      profitTrend,
      marginTrend,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}
