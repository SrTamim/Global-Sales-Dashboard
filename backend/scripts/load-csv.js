/**
 * Load Kaggle Global Superstore CSV into PostgreSQL.
 * Usage: node scripts/load-csv.js <path/to/Global_Superstore2.csv>
 *
 * CSV columns expected (comma or tab separated):
 * Row ID, Order ID, Order Date, Ship Date, Ship Mode, Customer ID, Customer Name,
 * Segment, City, State, Country, Postal Code, Market, Region, Product ID, Category,
 * Sub-Category, Product Name, Sales, Quantity, Discount, Profit, Shipping Cost, Order Priority
 */
require('dotenv').config({ path: '.env.local' });
const { Pool } = require('pg');
const fs = require('fs');
const readline = require('readline');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

function parseDate(s) {
  if (!s) return null;
  // Try DD/MM/YYYY and MM/DD/YYYY formats
  const parts = s.split('/');
  if (parts.length === 3) {
    const [a, b, c] = parts.map(Number);
    if (c > 31) {
      // c is year: DD/MM/YYYY
      return `${c}-${String(b).padStart(2, '0')}-${String(a).padStart(2, '0')}`;
    }
    // MM/DD/YYYY
    return `${c}-${String(a).padStart(2, '0')}-${String(b).padStart(2, '0')}`;
  }
  return s;
}

function detectSeparator(line) {
  const tabs = (line.match(/\t/g) || []).length;
  const commas = (line.match(/,/g) || []).length;
  return tabs > commas ? '\t' : ',';
}

async function main() {
  const csvPath = process.argv[2];
  if (!csvPath) {
    console.error('Usage: node scripts/load-csv.js <path/to/Global_Superstore2.csv>');
    process.exit(1);
  }

  const rl = readline.createInterface({ input: fs.createReadStream(csvPath) });
  let headers = null;
  let sep = ',';
  let batch = [];
  let total = 0;
  const BATCH_SIZE = 500;

  async function flushBatch() {
    if (!batch.length) return;
    const placeholders = batch.map((_, i) => {
      const base = i * 23;
      return `(${Array.from({ length: 23 }, (__, j) => `$${base + j + 1}`).join(',')})`;
    }).join(',');
    await pool.query(
      `INSERT INTO orders (row_id,order_id,order_date,ship_date,ship_mode,customer_id,customer_name,segment,country,city,state,postal_code,region,product_id,category,sub_category,product_name,sales,quantity,discount,profit,shipping_cost,order_priority) VALUES ${placeholders}`,
      batch.flat()
    );
    total += batch.length;
    process.stdout.write(`\r${total} rows inserted`);
    batch = [];
  }

  for await (const line of rl) {
    if (!headers) {
      sep = detectSeparator(line);
      headers = line.split(sep).map(h => h.replace(/"/g, '').trim().toLowerCase());
      continue;
    }

    const cols = line.split(sep).map(c => c.replace(/^"|"$/g, '').trim());
    if (cols.length < 10) continue;

    const g = (name) => {
      const idx = headers.indexOf(name);
      return idx >= 0 ? cols[idx] : '';
    };

    batch.push([
      parseInt(g('row id')) || null,
      g('order id'),
      parseDate(g('order date')),
      parseDate(g('ship date')),
      g('ship mode'),
      g('customer id'),
      g('customer name'),
      g('segment'),
      g('country'),
      g('city'),
      g('state'),
      g('postal code'),
      g('region'),
      g('product id'),
      g('category'),
      g('sub-category'),
      g('product name'),
      parseFloat(g('sales')) || 0,
      parseInt(g('quantity')) || 1,
      parseFloat(g('discount')) || 0,
      parseFloat(g('profit')) || 0,
      parseFloat(g('shipping cost')) || 0,
      g('order priority'),
    ]);

    if (batch.length >= BATCH_SIZE) await flushBatch();
  }

  await flushBatch();
  console.log(`\nLoaded ${total} rows.`);
  await pool.end();
}

main().catch(err => { console.error(err); process.exit(1); });
