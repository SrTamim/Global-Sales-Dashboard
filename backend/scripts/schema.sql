CREATE TABLE IF NOT EXISTS orders (
  id             SERIAL PRIMARY KEY,
  row_id         INTEGER,
  order_id       VARCHAR(50),
  order_date     DATE NOT NULL,
  ship_date      DATE,
  ship_mode      VARCHAR(50),
  customer_id    VARCHAR(50),
  customer_name  VARCHAR(150),
  segment        VARCHAR(50),
  country        VARCHAR(100),
  city           VARCHAR(100),
  state          VARCHAR(100),
  postal_code    VARCHAR(20),
  region         VARCHAR(80),
  product_id     VARCHAR(50),
  category       VARCHAR(50),
  sub_category   VARCHAR(50),
  product_name   VARCHAR(300),
  sales          NUMERIC(14, 4),
  quantity       INTEGER,
  discount       NUMERIC(6, 4),
  profit         NUMERIC(14, 4),
  shipping_cost  NUMERIC(10, 4),
  order_priority VARCHAR(20)
);

CREATE INDEX IF NOT EXISTS idx_orders_date     ON orders (order_date);
CREATE INDEX IF NOT EXISTS idx_orders_region   ON orders (region);
CREATE INDEX IF NOT EXISTS idx_orders_category ON orders (category);
CREATE INDEX IF NOT EXISTS idx_orders_segment  ON orders (segment);
CREATE INDEX IF NOT EXISTS idx_orders_country  ON orders (country);
CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders (customer_name);
CREATE INDEX IF NOT EXISTS idx_orders_product  ON orders (product_name);
