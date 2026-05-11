require('dotenv').config({ path: '.env.local' });
const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const SEGMENTS = ['Consumer', 'Corporate', 'Home Office'];
const SHIP_MODES = ['Standard Class', 'Second Class', 'First Class', 'Same Day'];
const ORDER_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

const REGIONS_COUNTRIES = [
  { region: 'North America', countries: ['United States', 'Canada', 'Mexico'] },
  { region: 'Western Europe', countries: ['Germany', 'France', 'United Kingdom', 'Italy', 'Spain', 'Netherlands', 'Sweden', 'Switzerland', 'Belgium', 'Portugal'] },
  { region: 'Eastern Europe', countries: ['Russia', 'Poland', 'Ukraine', 'Romania', 'Czech Republic', 'Hungary', 'Bulgaria'] },
  { region: 'Asia Pacific', countries: ['China', 'Japan', 'South Korea', 'Australia', 'Indonesia', 'Thailand', 'Malaysia', 'Singapore', 'Philippines', 'Vietnam', 'New Zealand'] },
  { region: 'South Asia', countries: ['India', 'Pakistan', 'Bangladesh', 'Sri Lanka', 'Nepal'] },
  { region: 'Latin America', countries: ['Brazil', 'Argentina', 'Colombia', 'Chile', 'Peru', 'Venezuela', 'Ecuador', 'Bolivia'] },
  { region: 'Africa', countries: ['South Africa', 'Nigeria', 'Kenya', 'Ghana', 'Ethiopia', 'Tanzania', 'Egypt', 'Morocco', 'Algeria'] },
  { region: 'Middle East', countries: ['Saudi Arabia', 'United Arab Emirates', 'Turkey', 'Israel', 'Kuwait', 'Qatar', 'Iran', 'Iraq'] },
  { region: 'Central Asia', countries: ['Kazakhstan', 'Uzbekistan', 'Turkmenistan', 'Azerbaijan'] },
  { region: 'Caribbean', countries: ['Cuba', 'Jamaica', 'Dominican Republic', 'Trinidad and Tobago', 'Haiti'] },
];

const CATALOG = [
  {
    category: 'Technology',
    items: [
      { sub: 'Phones',      products: ['Apple iPhone 14', 'Samsung Galaxy S23', 'Nokia 8.3', 'Motorola Moto G', 'Sony Xperia 5', 'Google Pixel 7', 'OnePlus 11'], baseMin: 120, baseMax: 1800, margin: [0.05, 0.30] },
      { sub: 'Accessories', products: ['Logitech MX Master Mouse', 'Belkin USB-C Hub', 'Apple AirPods Pro', 'HP USB Keyboard', 'Samsung 27" Monitor', 'Anker PowerBank 20K', 'JBL Bluetooth Speaker'], baseMin: 15, baseMax: 600, margin: [0.10, 0.40] },
      { sub: 'Copiers',     products: ['Xerox WorkCentre 7845', 'Canon iR-ADV C5560', 'HP LaserJet MFP M428', 'Kyocera ECOSYS M6630'], baseMin: 800, baseMax: 14000, margin: [0.05, 0.25] },
      { sub: 'Machines',    products: ['Brother Fax MFC-J995DW', 'Zebra ZT230 Label Printer', 'Epson WorkForce Pro WF-7840', 'HP DesignJet T650'], baseMin: 300, baseMax: 6000, margin: [0.04, 0.22] },
    ],
  },
  {
    category: 'Furniture',
    items: [
      { sub: 'Chairs',      products: ['HON 5413 Chair', 'Global Task Chair', 'Eurotech Leather Exec', 'Office Star Pro-Line II', 'Flash Furniture Mesh Back', 'Serta Manager Chair'], baseMin: 80, baseMax: 1500, margin: [0.02, 0.18] },
      { sub: 'Tables',      products: ['Bestar Executive L-Desk', 'Lorell Folding Table', 'Bretford Training Table', 'HON 10500 Series Desk', 'Mayline Synergy Table'], baseMin: 150, baseMax: 2500, margin: [0.01, 0.15] },
      { sub: 'Bookcases',   products: ['Bush Furniture Cabot 5-Shelf', 'Sauder Select 5-Shelf', 'Atlantic Oskar Adjustable', 'IKEA KALLAX Unit', 'Realspace PRO Outlet'], baseMin: 40, baseMax: 700, margin: [0.02, 0.20] },
      { sub: 'Furnishings', products: ['Deflecto Stackable Cube', 'Seth Thomas LED Clock', 'Eldon Image Series', 'Howard Miller Wall Clock', 'DAX Frames Set', 'Artistic Deck Organizer'], baseMin: 10, baseMax: 300, margin: [0.05, 0.35] },
    ],
  },
  {
    category: 'Office Supplies',
    items: [
      { sub: 'Binders',    products: ['Avery Heavy-Duty Binder', 'Cardinal EasyOpen Binder', 'Wilson Jones A/Z Tab', 'Ibico Designer View Binder', 'GBC DocuBind'], baseMin: 4, baseMax: 180, margin: [0.20, 0.55] },
      { sub: 'Paper',      products: ['Hammermill 8.5x11 Copy Paper', 'Xerox Multipurpose Paper', 'Georgia-Pacific Office Paper', 'HP All-in-One Printer Paper'], baseMin: 10, baseMax: 160, margin: [0.15, 0.45] },
      { sub: 'Storage',    products: ['Fellowes File Folder', 'Bankers Box File Box', 'Storex Drawer Cabinet', 'Rubbermaid Stackable', 'Sterilite Storage Bin'], baseMin: 15, baseMax: 350, margin: [0.20, 0.50] },
      { sub: 'Art',        products: ['BIC Round Stic Pens', 'Faber-Castell Colored Pencils', 'Avery HI-LITER Markers', 'Dixon Ticonderoga Pencils', 'Sharpie Permanent Markers'], baseMin: 3, baseMax: 80, margin: [0.25, 0.60] },
      { sub: 'Appliances', products: ['Fellowes Powershred 79Ci', 'Swingline 3745 Stapler', 'ACCO WireBind Machine', 'GBC CombBind C450E', 'Keurig K-Select Coffee Maker'], baseMin: 30, baseMax: 450, margin: [0.15, 0.40] },
      { sub: 'Envelopes',  products: ['Universal Self-Seal Envelopes', 'Quality Park Clasp Envelopes', 'Mead Press-It Seal-It Envelope', 'Columbian Kraft Envelope'], baseMin: 4, baseMax: 60, margin: [0.30, 0.60] },
      { sub: 'Fasteners',  products: ['Universal Binder Clips', 'Swingline Standard Staples', 'Advantus Binder Rings', 'ACCO Gem Paper Clips'], baseMin: 2, baseMax: 25, margin: [0.35, 0.65] },
      { sub: 'Labels',     products: ['Avery Address Labels', 'Avery Shipping Labels', 'DYMO LabelWriter 450', 'Avery Removable Labels'], baseMin: 4, baseMax: 60, margin: [0.30, 0.60] },
      { sub: 'Supplies',   products: ['Avery Rubber Bands', 'Universal Correction Fluid', 'Sparco Premium Tape', 'Scotch Transparent Tape', 'Post-it Super Sticky Notes'], baseMin: 3, baseMax: 80, margin: [0.25, 0.55] },
    ],
  },
];

function rnd(min, max) { return min + Math.random() * (max - min); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickWeighted(items, weights) {
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

function randomDate(startYear, endYear) {
  const start = new Date(startYear, 0, 1).getTime();
  const end = new Date(endYear, 11, 31).getTime();
  // Seasonal bias: Q4 gets ~1.8x more orders
  let d;
  do {
    d = new Date(start + Math.random() * (end - start));
    const month = d.getMonth();
    const accept = (month >= 9) ? 0.9 : 0.5;
    if (Math.random() < accept) break;
  } while (true);
  return d.toISOString().split('T')[0];
}

function addDays(dateStr, days) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

function generateCustomers(count) {
  const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Lisa', 'Daniel', 'Nancy', 'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Wei', 'Li', 'Ravi', 'Priya', 'Ahmed', 'Fatima', 'Carlos', 'Ana', 'Jean', 'Marie'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Wilson', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Lee', 'Walker', 'Hall', 'Chen', 'Kumar', 'Patel', 'Kim', 'Nguyen', 'Mueller', 'Dupont', 'Santos', 'Oliveira', 'Hassan'];
  const customers = [];
  for (let i = 0; i < count; i++) {
    const name = `${pick(firstNames)} ${pick(lastNames)}`;
    customers.push({ id: `CUST-${String(i + 1).padStart(5, '0')}`, name });
  }
  return customers;
}

async function main() {
  const ROWS = 20000;
  const customers = generateCustomers(800);
  const rows = [];
  let orderId = 1;

  for (let i = 0; i < ROWS; i++) {
    const orderDate = randomDate(2019, 2022);
    const shipDays = pick([2, 3, 4, 5, 6, 7, 8, 10, 14]);
    const shipDate = addDays(orderDate, shipDays);
    const customer = pick(customers);
    const segment = pick(SEGMENTS);
    const regionObj = pickWeighted(
      REGIONS_COUNTRIES,
      [30, 20, 8, 18, 10, 8, 6, 8, 3, 3]
    );
    const country = pick(regionObj.countries);
    const shipMode = pick(SHIP_MODES);

    const catObj = pickWeighted(CATALOG, [30, 25, 45]);
    const itemObj = pick(catObj.items);
    const product = pick(itemObj.products);
    const productId = `PROD-${catObj.category.substring(0, 3).toUpperCase()}-${String(Math.floor(Math.random() * 9000) + 1000)}`;

    const qty = pick([1, 1, 1, 2, 2, 3, 4, 5, 6, 8, 10]);
    const unitPrice = rnd(itemObj.baseMin, itemObj.baseMax);
    const discount = pickWeighted([0, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5], [50, 15, 10, 10, 7, 5, 3]) + 0;
    const sales = unitPrice * qty * (1 - discount);
    const marginPct = rnd(itemObj.margin[0], itemObj.margin[1]) - discount * 0.8;
    const profit = sales * marginPct;
    const shippingCost = rnd(2, 60);

    rows.push([
      i + 1,
      `US-${orderDate.substring(0, 4)}-${String(orderId++).padStart(6, '0')}`,
      orderDate,
      shipDate,
      shipMode,
      customer.id,
      customer.name,
      segment,
      country,
      'City',
      'State',
      '',
      regionObj.region,
      productId,
      catObj.category,
      itemObj.sub,
      product,
      Math.round(sales * 100) / 100,
      qty,
      discount,
      Math.round(profit * 100) / 100,
      Math.round(shippingCost * 100) / 100,
      pick(ORDER_PRIORITIES),
    ]);
  }

  console.log(`Inserting ${ROWS} rows...`);
  const batchSize = 500;
  for (let b = 0; b < rows.length; b += batchSize) {
    const batch = rows.slice(b, b + batchSize);
    const placeholders = batch.map((_, i) => {
      const base = i * 23;
      return `(${Array.from({ length: 23 }, (_, j) => `$${base + j + 1}`).join(',')})`;
    }).join(',');
    const flat = batch.flat();
    await pool.query(
      `INSERT INTO orders (row_id,order_id,order_date,ship_date,ship_mode,customer_id,customer_name,segment,country,city,state,postal_code,region,product_id,category,sub_category,product_name,sales,quantity,discount,profit,shipping_cost,order_priority) VALUES ${placeholders}`,
      flat
    );
    process.stdout.write(`\r${b + batch.length}/${ROWS}`);
  }

  console.log('\nDone.');
  await pool.end();
}

main().catch(err => { console.error(err); process.exit(1); });
