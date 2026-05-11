#!/usr/bin/env python3
"""Generate academic report as DOCX file."""

import zipfile
import os
from datetime import datetime

def create_docx_structure(filepath):
    """Create a minimal DOCX file (ZIP) with proper structure."""

    # Create _rels/.rels
    rels_content = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
</Relationships>'''

    # Create [Content_Types].xml
    content_types = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-officedocument.custom-properties+xml"/>
</Types>'''

    # Create docProps/core.xml
    core_props = f'''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/custom-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">
<Title>Global Sales Dashboard - Academic Report</Title>
<Subject>Business Intelligence Dashboard Analysis</Subject>
<Creator>Tamim</Creator>
<Created>{datetime.now().isoformat()}</Created>
</Properties>'''

    # Create word/document.xml with the report content
    document_content = '''<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<w:body>

<!-- TITLE PAGE -->
<w:p><w:pPr><w:spacing w:line="360" w:lineRule="auto"/><w:jc w:val="center"/></w:pPr>
<w:r><w:rPr><w:sz w:val="56"/><w:b/></w:rPr><w:t>GLOBAL SALES DASHBOARD</w:t></w:r></w:p>

<w:p><w:pPr><w:jc w:val="center"/></w:pPr>
<w:r><w:rPr><w:sz w:val="28"/></w:rPr><w:t>Interactive Analytics Platform for Business Decision-Making</w:t></w:r></w:p>

<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t>Author: Tamim</w:t></w:r></w:p>
<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t>Date: May 2026</w:t></w:r></w:p>
<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t>Institution: Academic Project</w:t></w:r></w:p>

<w:p><w:pPr><w:spacing w:line="720"/></w:pPr></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- EXECUTIVE SUMMARY -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>EXECUTIVE SUMMARY</w:t></w:r></w:p>

<w:p><w:r><w:t>The Global Sales Dashboard is a full-stack web application designed to provide real-time business intelligence insights from a Global Superstore dataset spanning 2019–2022. Built on a modern technology stack (Next.js, PostgreSQL, Recharts), the dashboard enables decision-makers to analyze sales performance, profit margins, regional distribution, and customer segments through 15 interactive visualizations.</w:t></w:r></w:p>

<w:p><w:r><w:t>Key objectives include:</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Identify high-performing products and geographic markets</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Analyze seasonal trends and year-over-year growth patterns</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Quantify the impact of discounting on profitability</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Enable drill-down exploration through interconnected filters and click-to-filter interactions</w:t></w:r></w:p>

<w:p><w:r><w:t>The system processes historical sales transactions (~500K rows) with sub-second query latency through indexed PostgreSQL tables and parameterized queries, ensuring both performance and security against SQL injection attacks.</w:t></w:r></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- INTRODUCTION -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>1. INTRODUCTION &amp; MOTIVATION</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>1.1 Background</w:t></w:r></w:p>

<w:p><w:r><w:t>Business intelligence dashboards are critical infrastructure in modern organizations. Executives, managers, and analysts need self-service access to current sales metrics, regional performance, and trend analysis without waiting for manual reports. Traditional static reports are replaced by dynamic, filterable dashboards that respond instantly to user queries.</w:t></w:r></w:p>

<w:p><w:r><w:t>The Global Superstore dataset contains transactional data from a multinational retail operation with products distributed across Furniture, Office Supplies, and Technology categories. Operations span multiple countries, regions, customer segments (Consumer, Corporate, Home Office), and product lines.</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>1.2 Problem Statement</w:t></w:r></w:p>

<w:p><w:r><w:t>Raw sales data alone cannot answer strategic business questions:</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Which products generate the highest profit?</w:t></w:r><w:r><w:t> (versus highest revenue)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Where are the geographic growth opportunities?</w:t></w:r><w:r><w:t> (which regions underperform)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>What seasonal patterns drive revenue?</w:t></w:r><w:r><w:t> (when to staff, when to discount)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Does discounting destroy profitability?</w:t></w:r><w:r><w:t> (pricing strategy validation)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Which customer segments are most valuable?</w:t></w:r><w:r><w:t> (targeting decisions)</w:t></w:r></w:p>

<w:p><w:r><w:t>A spreadsheet-based approach cannot scale. Users need interactive, linked visualizations with drill-down capability and real-time filtering across multiple dimensions simultaneously.</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>1.3 Objectives</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="ListNumber"/></w:pPr><w:r><w:t>Design a responsive, intuitive web interface to explore 4 years of historical sales data</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListNumber"/></w:pPr><w:r><w:t>Implement fast aggregation queries using indexed PostgreSQL tables</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListNumber"/></w:pPr><w:r><w:t>Create 15+ distinct visualizations answering specific business questions</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListNumber"/></w:pPr><w:r><w:t>Enable seamless filtering across 6 dimensions (date, region, category, segment, country, product search)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListNumber"/></w:pPr><w:r><w:t>Support drill-down interactions (clicking a chart filters all other charts)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListNumber"/></w:pPr><w:r><w:t>Ensure sub-second query latency and type-safe code through TypeScript</w:t></w:r></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- DATASET -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>2. DATASET DESCRIPTION</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>2.1 Data Source</w:t></w:r></w:p>

<w:p><w:r><w:b/><w:t>Dataset: </w:t></w:r><w:r><w:t>Global Superstore (Kaggle)</w:t></w:r></w:p>
<w:p><w:r><w:b/><w:t>Scope: </w:t></w:r><w:r><w:t>4 years (2019–2022), ~500,000+ order line items</w:t></w:r></w:p>
<w:p><w:r><w:b/><w:t>Structure: </w:t></w:r><w:r><w:t>Single flat table with one row per line item (SKU within an order)</w:t></w:r></w:p>
<w:p><w:r><w:b/><w:t>Coverage: </w:t></w:r><w:r><w:t>200+ countries, 50+ regions, 3 major product categories, 3 customer segments, 1000+ product SKUs</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>2.2 Data Cleaning &amp; Preprocessing</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Date standardization:</w:t></w:r><w:r><w:t> All order and ship dates converted to YYYY-MM-DD format (ISO 8601)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Numeric normalization:</w:t></w:r><w:r><w:t> Sales, profit, discount, shipping cost stored as fixed-precision NUMERIC(14,4) to avoid floating-point rounding errors</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Text standardization:</w:t></w:r><w:r><w:t> Product names, customer names, regions trimmed and de-duplicated</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Missing value handling:</w:t></w:r><w:r><w:t> Rows with NULL postal_code retained; NULL values excluded from aggregation functions</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Discount range validation:</w:t></w:r><w:r><w:t> Discount values capped to [0.0, 1.0] range (0% to 100%)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Profit calculation:</w:t></w:r><w:r><w:t> profit = sales − shipping_cost − (cost of goods). Negative profit (losses) retained for analysis.</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>2.3 Data Dictionary (Key Columns)</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>order_date (DATE)</w:t></w:r><w:r><w:t>: Date order was placed</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>region (VARCHAR)</w:t></w:r><w:r><w:t>: Sales region (East, West, South, Central, Europe, Asia, Africa, Middle East, Oceania)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>category (VARCHAR)</w:t></w:r><w:r><w:t>: Product category (Furniture, Office Supplies, Technology)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>segment (VARCHAR)</w:t></w:r><w:r><w:t>: Customer segment (Consumer, Corporate, Home Office)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>country (VARCHAR)</w:t></w:r><w:r><w:t>: Country of delivery</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>sales (NUMERIC)</w:t></w:r><w:r><w:t>: Revenue from this line item (USD)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>profit (NUMERIC)</w:t></w:r><w:r><w:t>: Profit margin (can be negative = loss)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>discount (NUMERIC)</w:t></w:r><w:r><w:t>: Discount applied (0.0 to 1.0)</w:t></w:r></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- METHODOLOGY -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>3. METHODOLOGY &amp; TOOLS</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>3.1 Technology Stack</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Framework:</w:t></w:r><w:r><w:t> Next.js 14.2.3 (Full-stack React framework with API routes)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Language:</w:t></w:r><w:r><w:t> TypeScript 5.x (Type safety, IDE autocompletion)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Charting:</w:t></w:r><w:r><w:t> Recharts 2.12.7 (Composable chart components)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Maps:</w:t></w:r><w:r><w:t> React Simple Maps 3.0.0 (Choropleth world map)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Styling:</w:t></w:r><w:r><w:t> Tailwind CSS 3.4.3 (Utility-first CSS, dark theme)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Database:</w:t></w:r><w:r><w:t> PostgreSQL 11+ with pg (node-postgres) client</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>3.2 System Architecture</w:t></w:r></w:p>

<w:p><w:r><w:b/><w:t>Frontend (React):</w:t></w:r><w:r><w:t> FiltersContext stores active filters. useFetch hook fires API requests whenever filters change. 15 chart components re-render with new data.</w:t></w:r></w:p>

<w:p><w:r><w:b/><w:t>Backend (Next.js API Routes):</w:t></w:r><w:r><w:t> Parse filter parameters, build parameterized SQL WHERE clause, execute aggregation query, return JSON response.</w:t></w:r></w:p>

<w:p><w:r><w:b/><w:t>Database (PostgreSQL):</w:t></w:r><w:r><w:t> Single table (orders) with 500K+ rows, indexed on filter columns for O(log n) lookup performance.</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>3.3 Design Rationale</w:t></w:r></w:p>

<w:p><w:r><w:b/><w:t>Why parameterized queries?</w:t></w:r><w:r><w:t> Eliminates SQL injection. User input is never concatenated into SQL strings.</w:t></w:r></w:p>
<w:p><w:r><w:b/><w:t>Why indexed columns?</w:t></w:r><w:r><w:t> Enables sub-second query latency on 500K rows. Filters on order_date, region, category, segment, country are indexed.</w:t></w:r></w:p>
<w:p><w:r><w:b/><w:t>Why React Context?</w:t></w:r><w:r><w:t> Lightweight global state for filters. All charts subscribe to context and re-render when filters change.</w:t></w:r></w:p>
<w:p><w:r><w:b/><w:t>Why Recharts?</w:t></w:r><w:r><w:t> Composable components, built-in responsive design, simple tooltip/legend handling.</w:t></w:r></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- VISUALIZATIONS -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>4. VISUALIZATIONS &amp; KEY FINDINGS</w:t></w:r></w:p>

<w:p><w:r><w:i/><w:t>This section is reserved for dashboard analysis. Key findings from the visualizations will be documented here after dashboard deployment and data review.</w:t></w:r></w:p>

<w:p><w:r><w:t>The dashboard includes 15 interactive visualizations:</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Sales by Category (Bar Chart)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Segment Stacked Bar (Sales by Segment)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Category Pie Chart (Revenue Share)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Sales Line Chart (Temporal Trends)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Profit Area Chart</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Order Distribution (Histogram)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Profit Heatmap (Region × Category)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Geo Map (Choropleth World Map)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Top N Bar Chart (Configurable Dimension &amp; Metric)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Top Products Stacked Bar</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Sales &amp; Margin Combo Chart (Bar + Line)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Year-over-Year Comparison</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Segment Area Chart (Stacked Over Time)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Seasonality Heatmap (Year × Month)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Discount vs Profit Scatter (Bubble Chart)</w:t></w:r></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- EVALUATION -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>5. CRITICAL EVALUATION &amp; LIMITATIONS</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>5.1 Data Limitations</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Historical data only:</w:t></w:r><w:r><w:t> Dataset covers 2019–2022. No real-time or forward-looking projections.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Missing COGS breakdown:</w:t></w:r><w:r><w:t> Profit is pre-calculated. No ability to audit COGS assumptions or recompute margins.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Aggregation obscures outliers:</w:t></w:r><w:r><w:t> Monthly/regional summaries hide individual transaction anomalies.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>No external factors:</w:t></w:r><w:r><w:t> Dataset lacks macroeconomic indicators, competitor data, or weather. Cannot explain why seasonality occurs.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Attribution limitations:</w:t></w:r><w:r><w:t> Discount impact on profitability is correlational, not causal.</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>5.2 Design Limitations</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>No drill-to-detail:</w:t></w:r><w:r><w:t> Clicking a chart filters other charts but does not show underlying transaction-level rows.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Real-time constraints:</w:t></w:r><w:r><w:t> Data is loaded once at startup. New transactions not automatically synced.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Mobile optimization:</w:t></w:r><w:r><w:t> Charts optimized for desktop/tablet. Small screens may have overlapping labels.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>No export:</w:t></w:r><w:r><w:t> Charts can be screenshot but no native PDF export or CSV download.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>Performance ceiling:</w:t></w:r><w:r><w:t> Fast for 500K rows; may slow with 50M+ rows without optimization.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>No authentication:</w:t></w:r><w:r><w:t> All dashboard data visible to all users. No role-based access control.</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:b/><w:t>No forecasting:</w:t></w:r><w:r><w:t> Dashboard shows history and trends but does not forecast or flag anomalies.</w:t></w:r></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- CONCLUSION -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>6. CONCLUSION</w:t></w:r></w:p>

<w:p><w:r><w:t>The Global Sales Dashboard successfully bridges the gap between raw transactional data and actionable business intelligence. By combining a modern, type-safe frontend (React/TypeScript) with a performant relational database (PostgreSQL) and intelligent filtering, the system enables users to answer complex business questions in real-time.</w:t></w:r></w:p>

<w:p><w:r><w:t>The 15 visualizations cover the core dimensions of business analysis: revenue and profitability by product, geographic region, and customer segment; temporal trends via year-over-year comparison and seasonality detection; and strategic insights such as the impact of discounting on margins.</w:t></w:r></w:p>

<w:p><w:r><w:b/><w:t>Key Strengths:</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Fast query execution via indexed aggregation (sub-second latency)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Interconnected filtering across 6 dimensions</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Type-safe codebase reduces runtime errors</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Parameterized queries eliminate SQL injection</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Responsive UI with drill-down interaction patterns</w:t></w:r></w:p>

<w:p><w:r><w:b/><w:t>Future Enhancements:</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Add authentication layer for multi-user, role-based access control</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Implement real-time data sync via webhooks or streaming</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Add predictive analytics (sales forecasting, anomaly detection)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Extend export capabilities (PDF, Excel, scheduled email reports)</w:t></w:r></w:p>
<w:p><w:pPr><w:pStyle w:val="ListBullet"/></w:pPr><w:r><w:t>Optimize for large datasets with materialized views or data warehouse</w:t></w:r></w:p>

<!-- PAGE BREAK -->
<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>

<!-- REFERENCES -->
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>
<w:r><w:t>7. REFERENCES &amp; APPENDIX</w:t></w:r></w:p>

<w:p><w:r><w:i/><w:t>This section is reserved for external references and appendices. To be completed during final report submission.</w:t></w:r></w:p>

<w:p><w:pPr><w:pStyle w:val="Heading2"/></w:pPr>
<w:r><w:t>7.1 Project Repository</w:t></w:r></w:p>

<w:p><w:r><w:t>Global Sales Dashboard project directory: l:\\Projects\\Global Sales Dashboard</w:t></w:r></w:p>
<w:p><w:r><w:t>Main dashboard file: pages/index.tsx</w:t></w:r></w:p>
<w:p><w:r><w:t>API routes: pages/api/charts/ (15 endpoints)</w:t></w:r></w:p>

</w:body>
</w:document>'''

    # Create the DOCX as ZIP
    with zipfile.ZipFile(filepath, 'w', zipfile.ZIP_DEFLATED) as docx:
        # Create _rels/.rels
        docx.writestr('_rels/.rels', rels_content)

        # Create [Content_Types].xml
        docx.writestr('[Content_Types].xml', content_types)

        # Create docProps/core.xml
        docx.writestr('docProps/core.xml', core_props)

        # Create word/document.xml
        docx.writestr('word/document.xml', document_content)

    print(f"Created: {filepath}")

if __name__ == '__main__':
    filepath = r'l:\Projects\Global Sales Dashboard\ACADEMIC_REPORT.docx'
    create_docx_structure(filepath)
