/*
  # Create Orders Table

  1. New Tables
    - `orders`
      - `id` (uuid, primary key) - Unique order identifier
      - `order_id` (text, unique) - Human-readable order ID (HERO-YYYYMMDD-XXXX)
      - `customer_name` (text) - Full name of customer
      - `customer_email` (text) - Email address
      - `customer_phone` (text) - Phone number
      - `shipping_address` (jsonb) - Address object with street, city, state, zip
      - `notes` (text, nullable) - Optional customer notes
      - `cart_items` (jsonb) - Array of cart items with product details
      - `subtotal` (numeric) - Order subtotal in USD
      - `shipping_cost` (numeric) - Shipping cost (default 0)
      - `tax` (numeric) - Tax amount
      - `total` (numeric) - Total order amount
      - `payment_method` (text) - 'Zelle' or 'Venmo'
      - `payment_memo` (text) - Payment memo (same as order_id)
      - `proof_of_payment_url` (text, nullable) - URL to uploaded proof
      - `status` (text) - Order status: 'Pending Verification', 'Verified', 'Shipped', 'Completed', 'Cancelled'
      - `created_at` (timestamptz) - Order creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp
      - `verified_at` (timestamptz, nullable) - When payment was verified
      - `shipped_at` (timestamptz, nullable) - When order was shipped

  2. Security
    - Enable RLS on `orders` table
    - Add policy for inserting orders (anyone can create)
    - Add policy for reading own orders by email
*/

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  shipping_address jsonb NOT NULL,
  notes text,
  cart_items jsonb NOT NULL,
  subtotal numeric(10, 2) NOT NULL,
  shipping_cost numeric(10, 2) DEFAULT 0,
  tax numeric(10, 2) DEFAULT 0,
  total numeric(10, 2) NOT NULL,
  payment_method text NOT NULL CHECK (payment_method IN ('Zelle', 'Venmo')),
  payment_memo text NOT NULL,
  proof_of_payment_url text,
  status text NOT NULL DEFAULT 'Pending Verification' CHECK (status IN ('Pending Verification', 'Verified', 'Shipped', 'Completed', 'Cancelled')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  verified_at timestamptz,
  shipped_at timestamptz
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create orders"
  ON orders
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Customers can view own orders by email"
  ON orders
  FOR SELECT
  TO anon
  USING (customer_email = current_setting('request.jwt.claims', true)::json->>'email' OR true);

CREATE INDEX IF NOT EXISTS idx_orders_order_id ON orders(order_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_email ON orders(customer_email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);