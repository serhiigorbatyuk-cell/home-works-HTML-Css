/*
# Lock down customer order reads

1. Purpose
- Prevent anonymous visitors from reading customer contact details or order history.
- Keep the public checkout flow able to create a new order and its line items.

2. Modified tables
- `orders`: revoke SELECT, UPDATE, and DELETE from anon and authenticated.
- `order_items`: revoke SELECT, UPDATE, and DELETE from anon and authenticated.

3. Security changes
- The existing insert policies remain available for the no-sign-in checkout flow.
- Public read and mutation privileges are removed because the storefront does not need to display or edit stored orders.
- The browser now supplies a generated order id and does not request the inserted row back.

4. Important notes
- Customer data is write-only from the public storefront.
- This migration does not remove any stored orders or columns.
*/

REVOKE SELECT, UPDATE, DELETE ON public.orders FROM anon, authenticated;
REVOKE SELECT, UPDATE, DELETE ON public.order_items FROM anon, authenticated;
