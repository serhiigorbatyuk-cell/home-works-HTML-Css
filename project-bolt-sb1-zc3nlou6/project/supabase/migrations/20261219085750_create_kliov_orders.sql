/*
# Create Kliov orders storage

1. Purpose
- Stores checkout submissions from the public fishing shop.
- Keeps a compact order record plus its purchased line items so the confirmation screen is backed by durable data.

2. New tables
- `orders`
  - `id`: generated UUID primary key.
  - `order_number`: human-readable order reference.
  - `customer_name`, `phone`, `email`: contact details entered at checkout.
  - `delivery_method`, `payment_method`: selected fulfillment options.
  - `total`: order total in Ukrainian hryvnia.
  - `status`: order lifecycle label, defaulting to `new`.
  - `created_at`: creation timestamp.
- `order_items`
  - `id`: generated UUID primary key.
  - `order_id`: parent order reference.
  - `product_id`, `product_name`: product snapshot at purchase time.
  - `quantity`, `unit_price`: purchased quantity and price.

3. Security
- Row level security is enabled on both tables.
- This is a no-sign-in storefront, so anon and authenticated roles can create and read checkout records needed by the storefront.
- Four explicit CRUD policies are created per table.
- Data API privileges are granted only to anon, authenticated, and service_role for the operations used by the storefront.

4. Important notes
- Order item names and prices are snapshots, so later catalog edits do not change an existing order.
- No customer account or authentication is introduced by this migration.
*/

CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE,
  customer_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  delivery_method text NOT NULL,
  payment_method text NOT NULL,
  total numeric(12, 2) NOT NULL CHECK (total >= 0),
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id text NOT NULL,
  product_name text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price numeric(12, 2) NOT NULL CHECK (unit_price >= 0)
);

CREATE INDEX IF NOT EXISTS order_items_order_id_idx ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS orders_created_at_idx ON public.orders(created_at DESC);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.orders TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.order_items TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.orders TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.order_items TO service_role;

DROP POLICY IF EXISTS "Storefront can read orders" ON public.orders;
CREATE POLICY "Storefront can read orders" ON public.orders FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Storefront can create orders" ON public.orders;
CREATE POLICY "Storefront can create orders" ON public.orders FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Storefront can update orders" ON public.orders;
CREATE POLICY "Storefront can update orders" ON public.orders FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Storefront can delete orders" ON public.orders;
CREATE POLICY "Storefront can delete orders" ON public.orders FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Storefront can read order items" ON public.order_items;
CREATE POLICY "Storefront can read order items" ON public.order_items FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "Storefront can create order items" ON public.order_items;
CREATE POLICY "Storefront can create order items" ON public.order_items FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Storefront can update order items" ON public.order_items;
CREATE POLICY "Storefront can update order items" ON public.order_items FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "Storefront can delete order items" ON public.order_items;
CREATE POLICY "Storefront can delete order items" ON public.order_items FOR DELETE TO anon, authenticated USING (true);
