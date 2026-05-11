# Global Sales Dashboard

A full-stack interactive analytics dashboard built on the Global Superstore dataset. Designed to answer real business questions: **which products make the most money, which locations perform best, when to sell, and where money is being lost.**

---

## Table of Contents

1. [What the Dashboard Does](#what-the-dashboard-does)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Database](#database)
5. [How Data Flows](#how-data-flows)
6. [Filter System](#filter-system)
7. [KPI Cards](#kpi-cards)
8. [Every Chart — Explained](#every-chart--explained)
9. [API Reference](#api-reference)
10. [Key Components](#key-components)
11. [How to Run](#how-to-run)
12. [How to Load Data](#how-to-load-data)
13. [Common Questions](#common-questions)

---

## What the Dashboard Does

The dashboard answers the core questions a business decision-maker needs:

| Business Question | Chart(s) That Answer It |
|---|---|
| Which product makes the most money? | Top N Bar Chart (Products by Profit) |
| Which location sells best? | Geo Map, Top N (City / Country), Seasonality Heatmap |
| When should I sell / stock up? | Seasonality Heatmap, YoY Comparison, Sales Line Chart |
| Do discounts hurt profit? | Discount vs Profit Scatter |
| How is profit spread across regions? | Profit Heatmap (Region × Category) |

Everything is connected to a **global filter bar** — change a date range, region, or category and every single chart updates simultaneously.

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Framework | Next.js | 14.2.3 | Full-stack React framework (pages + API routes) |
| UI Library | React | 18 | Component system |
| Language | TypeScript | 5 | Type safety across frontend and backend |
| Charting | Recharts | 2.12.7 | All charts (bar, line, area, scatter, pie, combo) |
| Maps | React Simple Maps | 3.0.0 | Choropleth world map |
| Color Scales | D3-scale + D3-scale-chromatic | — | Map gradient coloring |
| Styling | Tailwind CSS | 3.4.3 | Dark theme, responsive grid layout |
| Date Utilities | date-fns | 3.6.0 | Date formatting and manipulation |
| Conditional Classes | clsx | 2.1.1 | Dynamic Tailwind class merging |
| Database | PostgreSQL | 11+ | All sales data storage |
| DB Client | pg (node-postgres) | 8.11.5 | Connection pooling, parameterized queries |

---

## Project Structure

```
Global Sales Dashboard/
├── pages/
│   ├── index.tsx              # Main dashboard page (single page app)
│   ├── _app.tsx               # Next.js app wrapper (FiltersContext provider)
│   └── api/
│       ├── kpi.ts             # KPI endpoint (6 metrics + 3 trends)
│       ├── filters/
│       │   ├── options.ts     # Dropdown options (regions, categories, etc.)
│       │   └── products.ts    # Product list for TopProducts filter
│       └── charts/
│           ├── sales-by-category.ts
│           ├── segment-sales.ts
│           ├── category-share.ts
│           ├── sales-over-time.ts
│           ├── profit-over-time.ts
│           ├── order-distribution.ts
│           ├── profit-heatmap.ts
│           ├── geo-sales.ts
│           ├── top-n.ts
│           ├── top-products-stacked.ts
│           ├── sales-margin-combo.ts
│           ├── yoy-comparison.ts
│           ├── segment-area.ts
│           ├── discount-profit.ts      
│           └── seasonality.ts          
├── frontend/
│   ├── components/
│   │   ├── KPICard.tsx        # Summary stat card
│   │   ├── FilterBar.tsx      # Global filter bar with multi-selects
│   │   ├── ChartCard.tsx      # Reusable chart wrapper (title, badge, spinner)
│   │   └── charts/
│   │       ├── SalesByCategoryChart.tsx
│   │       ├── SegmentStackedBar.tsx
│   │       ├── CategoryPieChart.tsx
│   │       ├── SalesLineChart.tsx
│   │       ├── ProfitAreaChart.tsx
│   │       ├── OrderHistogram.tsx
│   │       ├── ProfitHeatmap.tsx
│   │       ├── GeoMap.tsx
│   │       ├── TopNBarChart.tsx
│   │       ├── TopProductsStackedBar.tsx
│   │       ├── SalesMarginCombo.tsx
│   │       ├── YoYComparison.tsx
│   │       ├── SegmentAreaChart.tsx
│   │       ├── DiscountProfitScatter.tsx   # NEW
│   │       └── SeasonalityHeatmap.tsx      # NEW
│   ├── context/
│   │   └── FiltersContext.tsx # Global filter state (React Context)
│   ├── hooks/
│   │   └── useFetch.ts        # Data fetching hook with loading/error states
│   └── types/
│       └── index.ts           # TypeScript interfaces for all data shapes
├── backend/
│   ├── db/
│   │   ├── db.ts              # PostgreSQL connection pool
│   │   └── queryBuilder.ts    # SQL WHERE clause builder from filter params
│   └── scripts/
│       ├── schema.sql         # CREATE TABLE + indexes
│       ├── seed.js            # Insert sample rows
│       └── load-csv.js        # Bulk load CSV into DB
├── public/                    # Static assets
├── .env.local                 # DATABASE_URL (not committed)
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Database

### Connection

Configured via `.env.local`:

```env
DATABASE_URL=postgresql://postgres:admin123@localhost:5432/global_sales
```

The backend uses a `pg.Pool` (connection pool) defined in `backend/db/db.ts`. The pool reuses connections across requests — no new TCP handshake per query.

### Table: `orders`

Single flat table. Every row = one line item from an order.

```sql
CREATE TABLE orders (
  id             SERIAL PRIMARY KEY,
  row_id         INTEGER,
  order_id       VARCHAR(50),
  order_date     DATE,
  ship_date      DATE,
  ship_mode      VARCHAR(50),      -- 'First Class', 'Second Class', 'Standard Class', 'Same Day'
  customer_id    VARCHAR(50),
  customer_name  VARCHAR(100),
  segment        VARCHAR(50),      -- 'Consumer', 'Corporate', 'Home Office'
  country        VARCHAR(100),
  city           VARCHAR(100),
  state          VARCHAR(100),
  postal_code    VARCHAR(20),
  region         VARCHAR(50),
  product_id     VARCHAR(50),
  category       VARCHAR(50),      -- 'Furniture', 'Office Supplies', 'Technology'
  sub_category   VARCHAR(50),      -- 'Chairs', 'Phones', 'Binders', etc.
  product_name   VARCHAR(255),
  sales          NUMERIC(14,4),
  quantity       INTEGER,
  discount       NUMERIC(5,4),     -- 0.0 to 1.0 (e.g. 0.2 = 20% discount)
  profit         NUMERIC(14,4),    -- can be negative (loss)
  shipping_cost  NUMERIC(14,4),
  order_priority VARCHAR(20)
);
```

### Indexes

```sql
CREATE INDEX ON orders (order_date);
CREATE INDEX ON orders (region);
CREATE INDEX ON orders (category);
CREATE INDEX ON orders (segment);
CREATE INDEX ON orders (country);
CREATE INDEX ON orders (customer_name);
CREATE INDEX ON orders (product_name);
```

Indexes ensure filters on these columns are fast even with hundreds of thousands of rows.

### Data Range

Default dataset: **2019-01-01 to 2022-12-31** (4 years, Global Superstore data).

---

## How Data Flows

```
User interacts with FilterBar
        ↓
FiltersContext (React Context) updates global filter state
        ↓
Every chart's useFetch hook detects queryString change
        ↓
Browser sends GET /api/charts/<name>?startDate=...&region=...&...
        ↓
Next.js API route receives request
        ↓
parseFilters() extracts query params
buildWhereClause() generates parameterized SQL WHERE clause
        ↓
PostgreSQL executes aggregation query
        ↓
JSON response → chart component re-renders with new data
```

### Query Builder

`backend/db/queryBuilder.ts` converts filter params into a safe parameterized SQL WHERE clause:

```typescript
// Input
{ startDate: '2021-01-01', regions: ['East', 'West'], search: 'chair' }

// Output
{
  where: "WHERE order_date >= $1 AND order_date <= $2 AND region = ANY($3) AND (product_name ILIKE $4 OR customer_name ILIKE $4)",
  values: ['2021-01-01', undefined, ['East', 'West'], '%chair%']
}
```

`ANY($n)` is a PostgreSQL array operator — passes the whole array as one parameter, preventing SQL injection.

---

## Filter System

The filter bar (`frontend/components/FilterBar.tsx`) provides:

| Filter | Type | SQL Operator |
|---|---|---|
| Start Date | Date input | `order_date >= $n` |
| End Date | Date input | `order_date <= $n` |
| Regions | Multi-select checkbox dropdown | `region = ANY($n)` |
| Categories | Multi-select checkbox dropdown | `category = ANY($n)` |
| Segments | Multi-select checkbox dropdown | `segment = ANY($n)` |
| Countries | Multi-select checkbox dropdown | `country = ANY($n)` |
| Search | Text input (debounced 400ms) | `product_name ILIKE $n OR customer_name ILIKE $n` |

**Active filter chips** appear at the right of the bar — colored by type, each with an × to remove individually.

**Reset button** appears only when filters differ from defaults.

Filter state lives in `FiltersContext`. All chart components read `queryString` from context and append it to their API URL, so every chart reflects every filter automatically.

### Chart-level drill-down (click-to-filter)

Some charts also write back to the filter state on click:

| Chart | Click Action |
|---|---|
| Sales by Category | Clicking a bar sets `categories` filter to that category |
| Profit Heatmap | Clicking a region label sets `regions` filter |
| Geo Map | Clicking a country sets the search field to that country |

---

## KPI Cards

Six summary cards at the top of the dashboard. Source: `GET /api/kpi`.

| Card | SQL | Icon |
|---|---|---|
| Total Sales | `SUM(sales)` | 💰 |
| Total Profit | `SUM(profit)` | 📈 |
| Profit Margin | `SUM(profit) / SUM(sales) * 100` | 🎯 |
| Total Orders | `COUNT(DISTINCT order_id)` | 📦 |
| Customers | `COUNT(DISTINCT customer_id)` | 👥 |
| Products | `COUNT(DISTINCT product_name)` | 🏷️ |

The KPI endpoint also calculates **year-over-year trend** for sales, profit, and margin by comparing the filtered period to the equivalent prior-year period.

---

## Every Chart — Explained

### 1. Sales by Category (`SalesByCategoryChart`)
- **Type:** Vertical bar chart
- **Library:** Recharts `BarChart`
- **X-axis:** Category (Furniture, Office Supplies, Technology)
- **Y-axis:** Total Sales (formatted as $K or $M)
- **Colors:** Indigo, cyan, amber (fixed per category index)
- **Interactivity:** Click a bar → filters all charts to that category
- **SQL:** `SELECT category, SUM(sales) FROM orders GROUP BY category`

### 2. Segment Stacked Bar (`SegmentStackedBar`)
- **Type:** Stacked vertical bar chart
- **Library:** Recharts `BarChart` with multiple `<Bar>` components
- **X-axis:** Product category
- **Y-axis:** Total sales
- **Stacks:** Consumer (cyan), Corporate (indigo), Home Office (amber)
- **Purpose:** See which customer segment drives each category
- **SQL:** `SELECT category, segment, SUM(sales) FROM orders GROUP BY category, segment`

### 3. Category Pie Chart (`CategoryPieChart`)
- **Type:** Donut pie chart
- **Library:** Recharts `PieChart` + `Pie` with `innerRadius`
- **Shows:** % share of total sales by category
- **Custom label:** `{category} {percentage}%` rendered outside the arc
- **SQL:** `SELECT category, SUM(sales), (SUM(sales)/total * 100) AS percentage`

### 4. Sales Line Chart (`SalesLineChart`)
- **Type:** Line chart with dots
- **Library:** Recharts `LineChart`
- **X-axis:** Month (formatted `MMM yyyy`)
- **Y-axis:** Total monthly sales
- **Purpose:** Spot upward/downward trends over time
- **SQL:** `SELECT DATE_TRUNC('month', order_date) AS month, SUM(sales) FROM orders GROUP BY month ORDER BY month`

### 5. Profit Area Chart (`ProfitAreaChart`)
- **Type:** Filled area chart
- **Library:** Recharts `AreaChart` with gradient fill
- **X-axis:** Month
- **Y-axis:** Total monthly profit (can go negative)
- **Fill:** SVG `linearGradient` from emerald to transparent
- **SQL:** Same as sales-over-time but `SUM(profit)`

### 6. Order Histogram (`OrderHistogram`)
- **Type:** Vertical bar chart acting as histogram
- **Library:** Recharts `BarChart`
- **X-axis:** Order value bucket (e.g. "$50–$200", ">$5K")
- **Y-axis:** Count of orders in that bucket
- **Purpose:** Understand order size distribution — most orders are small vs a few very large
- **SQL:** Uses `CASE WHEN sales < 50 THEN 'bucket1'...` to bin rows into 8 buckets

### 7. Profit Heatmap (`ProfitHeatmap`)
- **Type:** Custom SVG grid heatmap (not a Recharts component)
- **Axes:** Rows = Regions, Columns = Categories
- **Color:** Red (loss) → white (breakeven) → green (profit), computed with linear interpolation
- **Interactivity:** Click a region label → filters all charts to that region
- **SQL:** `SELECT region, category, SUM(profit), SUM(sales) FROM orders GROUP BY region, category`

### 8. Geo Map (`GeoMap`)
- **Type:** Choropleth world map
- **Library:** React Simple Maps (`ComposableMap`, `Geographies`, `Geography`)
- **Color:** Blue gradient (D3 `scaleSequential` + `interpolateBlues`)
- **Tooltip:** Appears on hover with country name + sales + profit
- **Interactivity:** Click country → sets search filter to country name
- **Data join:** API returns `{country, total_sales}` → matched to TopoJSON country names
- **SQL:** `SELECT country, SUM(sales), SUM(profit) FROM orders GROUP BY country`

### 9. Top N Bar Chart (`TopNBarChart`)
- **Type:** Horizontal bar chart (layout="vertical" in Recharts)
- **Toggle — Dimension:** Products | Sub-Category | City | Country
- **Toggle — Metric:** Sales | Profit
- **Toggle — N:** 5 / 10 / 20
- **Colors:** Gradient from indigo (top) to lighter (bottom) for sales; green gradient for profit
- **Chart height:** Dynamic — `max(280, N * 28)` pixels so all bars are readable
- **SQL:** `SELECT product_name/sub_category/city/country AS name, SUM(sales), SUM(profit) FROM orders GROUP BY name ORDER BY metric DESC LIMIT N`

### 10. Top Products Stacked Bar (`TopProductsStackedBar`)
- **Type:** Stacked vertical bar (sales + profit side by side per product)
- **Controls:** Multi-select product filter, multi-select country filter, N selector
- **Colors:** Indigo = sales, emerald = profit
- **SQL:** `SELECT product_name, SUM(sales), SUM(profit) FROM orders WHERE product_name = ANY(...) GROUP BY product_name ORDER BY total_sales DESC LIMIT N`

### 11. Sales & Margin Combo (`SalesMarginCombo`)
- **Type:** Combo chart — bar + line on dual Y-axes
- **Library:** Recharts `ComposedChart` with `Bar` + `Line` + `YAxis` (two instances)
- **Left Y-axis:** Monthly sales (bars, indigo)
- **Right Y-axis:** Profit margin % (line, amber)
- **Purpose:** See if months with high sales also have high margins — or if discounts are eating profit during peak periods
- **SQL:** `SELECT DATE_TRUNC('month', order_date), SUM(sales), SUM(profit)/SUM(sales)*100 AS margin_pct FROM orders GROUP BY month`

### 12. Year-over-Year Comparison (`YoYComparison`)
- **Type:** Multi-line chart (one line per year)
- **Library:** Recharts `LineChart` with one `<Line>` per year found in data
- **X-axis:** Month number (Jan–Dec)
- **Y-axis:** Monthly sales
- **Purpose:** Is this year outperforming last year? Which month did it diverge?
- **SQL:** Pivots `year × month` data: `SELECT year, month, SUM(sales) FROM orders GROUP BY year, month` — frontend pivots into `[{ month: 'Jan', 2019: 12000, 2020: 14000, ... }]`

### 13. Segment Area Chart (`SegmentAreaChart`)
- **Type:** Stacked area chart
- **Library:** Recharts `AreaChart` with `stackId="a"` on all three `<Area>` components
- **Segments:** Consumer (cyan), Corporate (indigo), Home Office (amber)
- **X-axis:** Month
- **Purpose:** See how segment mix shifts over time
- **SQL:** `SELECT DATE_TRUNC('month', order_date), segment, SUM(sales) FROM orders GROUP BY month, segment`

### 14. Seasonality Heatmap (`SeasonalityHeatmap`) — NEW
- **Type:** Custom HTML table heatmap
- **Axes:** Rows = Years (2019–2022), Columns = Months (Jan–Dec)
- **Toggle — Metric:** Sales | Profit | Orders
- **Color:** Each cell shaded by value intensity (darker = higher). Profit uses red for negative cells.
- **Bottom row:** All-years monthly total (indigo gradient) — instantly shows which months are always strong
- **Purpose:** Spot seasonality patterns — "Q4 always peaks", "February always slow"
- **SQL:** `SELECT EXTRACT(YEAR FROM order_date), EXTRACT(MONTH FROM order_date), SUM(sales), SUM(profit), COUNT(DISTINCT order_id) FROM orders GROUP BY year, month`

### 15. Discount vs Profit Scatter (`DiscountProfitScatter`) — NEW
- **Type:** Scatter chart with sized bubbles
- **Library:** Recharts `ScatterChart` with custom dot renderer
- **X-axis:** Discount % (0–90%)
- **Y-axis:** Average profit margin % at that discount level
- **Bubble size:** Proportional to sales volume at that discount level
- **Color:** Per category (amber = Furniture, cyan = Office Supplies, indigo = Technology)
- **Red reference line:** y=0 (break-even). Points below = money-losing discount levels
- **Purpose:** Find the discount threshold that destroys profit. Critical for pricing decisions.
- **SQL:** `SELECT ROUND(discount * 100) AS discount_pct, AVG(profit/sales * 100) AS avg_margin, category FROM orders GROUP BY discount_pct, category`

---

## API Reference

All endpoints are `GET`. All accept the same filter query parameters:

### Common Query Parameters

| Param | Type | Example | Description |
|---|---|---|---|
| `startDate` | string | `2021-01-01` | Inclusive start date |
| `endDate` | string | `2022-12-31` | Inclusive end date |
| `region` | string or string[] | `East` or `region=East&region=West` | Filter by region(s) |
| `category` | string or string[] | `Technology` | Filter by category/categories |
| `segment` | string or string[] | `Consumer` | Filter by segment(s) |
| `country` | string or string[] | `United States` | Filter by country/countries |
| `search` | string | `chair` | Search product name or customer name (case-insensitive) |

### Endpoints

| Endpoint | Extra Params | Returns |
|---|---|---|
| `GET /api/kpi` | — | `{totalSales, totalProfit, profitMargin, totalOrders, totalCustomers, totalProducts, salesTrend, profitTrend, marginTrend}` |
| `GET /api/filters/options` | — | `{regions[], categories[], segments[], countries[], minDate, maxDate}` |
| `GET /api/charts/sales-by-category` | — | `[{category, total_sales, total_profit}]` |
| `GET /api/charts/segment-sales` | — | `[{category, segment, total_sales}]` |
| `GET /api/charts/category-share` | — | `[{category, total_sales, percentage}]` |
| `GET /api/charts/sales-over-time` | — | `[{month, total_sales}]` |
| `GET /api/charts/profit-over-time` | — | `[{month, total_profit}]` |
| `GET /api/charts/order-distribution` | — | `[{bucket, bucket_id, count}]` |
| `GET /api/charts/profit-heatmap` | — | `[{region, category, profit, sales}]` |
| `GET /api/charts/geo-sales` | — | `[{country, total_sales, total_profit}]` |
| `GET /api/charts/top-n` | `type=products\|subcategory\|city\|country`, `metric=sales\|profit`, `n=5\|10\|20` | `[{name, total_sales, total_profit, order_count}]` |
| `GET /api/charts/top-products-stacked` | `product=`, `filterCountry=`, `n=` | `[{name, total_sales, total_profit}]` |
| `GET /api/charts/sales-margin-combo` | — | `[{month, total_sales, margin_pct}]` |
| `GET /api/charts/yoy-comparison` | — | `{chartData[], years[]}` |
| `GET /api/charts/segment-area` | — | `[{month, segment, total_sales}]` |
| `GET /api/charts/discount-profit` | — | `[{discount_pct, avg_margin, total_sales, order_count, category}]` |
| `GET /api/charts/seasonality` | — | `[{year, month, total_sales, total_profit, order_count}]` |

---

## Key Components

### `ChartCard` (`frontend/components/ChartCard.tsx`)

Wrapper used by every chart. Provides:
- Title + chart type badge (top left)
- Optional action buttons/toggles (top right)
- Loading spinner (centered)
- Error message (rose text)
- Children = the actual chart

```tsx
<ChartCard title="My Chart" chartType="Bar Chart" loading={loading} error={error} actions={<MyToggle />}>
  <MyRechartComponent />
</ChartCard>
```

### `useFetch` (`frontend/hooks/useFetch.ts`)

```typescript
const { data, loading, error } = useFetch<MyType[]>('/api/charts/foo?bar=1');
```

- Fires on mount and whenever the URL string changes
- Cleans up on unmount (prevents state updates after navigation)
- Returns typed `data | null`, `loading: boolean`, `error: string | null`

### `FiltersContext` (`frontend/context/FiltersContext.tsx`)

```typescript
const { filters, setFilters, resetFilters, queryString } = useFilters();
```

- `filters` — current filter state object
- `setFilters(partial)` — merge partial update into filter state
- `resetFilters()` — reset to defaults
- `queryString` — URL-encoded string ready to append to API calls (e.g. `startDate=2021-01-01&region=East`)

### `queryBuilder` (`backend/db/queryBuilder.ts`)

```typescript
const filters = parseFilters(req);          // Extract from req.query
const { where, values } = buildWhereClause(filters);  // Build SQL

await query(`SELECT ... FROM orders ${where} GROUP BY ...`, values);
```

Never uses string interpolation for user values — all user input goes through `$n` parameters.

---

## How to Run

### Prerequisites

- Node.js 18+
- PostgreSQL 11+ running locally
- npm or yarn

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local
echo "DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/global_sales" > .env.local

# 3. Create the database in PostgreSQL
psql -U postgres -c "CREATE DATABASE global_sales;"

# 4. Create table and indexes
npm run db:schema

# 5. Load data (choose one)
npm run db:seed          # Insert sample/test rows
npm run db:load-csv      # Load from a CSV file (see below)

# 6. Start development server
npm run dev
# Open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

---

## How to Load Data

### Option A — Seed (sample data)

```bash
npm run db:seed
```

Inserts a small set of generated rows for testing the UI.

### Option B — Load CSV

```bash
node backend/scripts/load-csv.js path/to/your/orders.csv
```

The CSV must match the column order of the `orders` table. The Global Superstore dataset from Kaggle works directly.

Expected CSV columns (in order):
`row_id, order_id, order_date, ship_date, ship_mode, customer_id, customer_name, segment, country, city, state, postal_code, region, product_id, category, sub_category, product_name, sales, quantity, discount, profit, shipping_cost, order_priority`

---

## Common Questions

**Q: Why is every chart a dynamic import with `ssr: false`?**  
Recharts and React Simple Maps use browser APIs (`window`, SVG measurement) that are not available during Next.js server-side rendering. `ssr: false` tells Next.js to skip rendering these components on the server and only load them in the browser.

**Q: How does clicking a chart bar update all other charts?**  
Each chart calls `setFilters()` from `FiltersContext`. This updates the global state. Every chart's `useFetch` hook has the `queryString` in its URL dependency — when `queryString` changes, all fetches re-fire with the new filter.

**Q: Why does the search input have a 400ms delay?**  
Debouncing. Without it, every keystroke fires a database query. With 400ms debounce, the query only fires when the user pauses typing.

**Q: What does `ANY($n)` mean in the SQL?**  
It's a PostgreSQL array operator. `region = ANY($1)` where `$1 = ['East', 'West']` is equivalent to `region IN ('East', 'West')`. It lets us pass an entire array as a single parameterized value, preventing SQL injection.

**Q: Can the dashboard handle negative profit?**  
Yes. The `profit` column is `NUMERIC(14,4)` and can be negative (loss). The Profit Area Chart, Profit Heatmap (red cells), and Discount Scatter all explicitly handle and highlight negative values.

**Q: How is the Geo Map colored?**  
D3's `scaleSequential` maps the range `[0, maxSales]` to the `interpolateBlues` color scale. Countries with no sales data are rendered in a neutral slate color. Country names are matched between the API response and TopoJSON feature properties by string comparison.

**Q: What is `DATE_TRUNC('month', order_date)`?**  
PostgreSQL function that rounds a date down to the first day of its month. Used to group daily orders into monthly buckets for time-series charts. Example: `2021-03-15` → `2021-03-01`.

**Q: How does YoY comparison work?**  
The API returns rows with `{year, month, total_sales}`. The frontend pivots this into an array of objects like `[{ month: 'Jan', '2019': 12000, '2020': 15000, '2021': 18000, '2022': 14000 }]`. Recharts then renders one `<Line>` per year key.

**Q: How does the Discount Scatter bubble size work?**  
A custom `shape` prop on Recharts `<Scatter>` renders an SVG `<circle>`. The radius is computed as `Math.max(4, Math.min(18, Math.sqrt(total_sales / 500)))` — square root scaling so outliers don't dominate. Larger bubble = more revenue volume at that discount level.

---

*Built with Next.js + Recharts + PostgreSQL · Global Superstore Dataset*
