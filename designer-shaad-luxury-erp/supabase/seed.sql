-- Seed default shop settings, sample fabrics/trims, and suppliers
insert into public.shop_settings (id, shop_name, tagline, phone, address, invoice_terms)
values (
  1,
  'DESIGNER SHAAD',
  'Crafted for Your Most Beautiful Moments',
  '+91 8573095963',
  'Hazratganj, Lucknow, UP',
  '50% advance required at booking. Complimentary first fitting alteration within 14 days of delivery.'
)
on conflict (id) do nothing;

insert into public.inventory_items (sku, name, category, unit, stock_qty, reorder_level, unit_cost)
values
  ('FAB-RAW-001', 'Ivory Raw Silk (Pure Banarasi)', 'fabric', 'meters', 42, 10, 2400),
  ('FAB-VEL-002', 'Deep Burgundy Bridal Velvet', 'fabric', 'meters', 28, 8, 3200),
  ('FAB-JMQ-003', 'Champagne Jamawar Brocade', 'fabric', 'meters', 19, 6, 3800),
  ('EMB-ZAR-001', 'Antique Gold Zardozi Dabka Thread', 'embroidery', 'spools', 65, 15, 450),
  ('TRM-BTN-001', 'Kundan & Pearl Sherwani Buttons (Set of 7)', 'accessory', 'sets', 24, 5, 1100),
  ('TRM-LIN-001', 'Breathable Mulmul & Satin Lining', 'trim', 'meters', 90, 20, 320)
on conflict (sku) do nothing;

insert into public.suppliers (name, contact_person, phone, location, specialty)
values
  ('Varanasi Heritage Looms', 'Raza Ansari', '+91 9839011223', 'Varanasi, UP', 'Pure Silk & Jamawar Brocade'),
  ('Lucknow Zardozi House', 'Farhan Mirza', '+91 9838044556', 'Chowk, Lucknow', 'Dabka, Kora & Bullion Threads'),
  ('Jaipur Royal Trims', 'Mahendra Singh', '+91 9829077889', 'Johari Bazar, Jaipur', 'Kundan Buttons & Tassels')
on conflict do nothing;
