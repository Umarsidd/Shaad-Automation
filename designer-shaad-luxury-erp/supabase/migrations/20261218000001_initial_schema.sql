-- DESIGNER SHAAD Luxury Couture & Tailoring ERP
-- Initial Schema Migration (PostgreSQL + Supabase RLS + Storage)

create extension if not exists "pgcrypto";

-- Private schema for internal RLS helper functions (not exposed via PostgREST)
create schema if not exists private;

-- ============================================================================
-- 1. PROFILES (Staff & Role-Based Access)
-- ============================================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('admin', 'manager', 'reception', 'tailor')) default 'reception',
  specialty text,
  phone text,
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function private.has_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.is_active = true
      and p.role = any(allowed_roles)
  );
$$;

-- ============================================================================
-- 2. CUSTOMERS & APPOINTMENTS
-- ============================================================================
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  whatsapp_number text not null unique,
  location text,
  email text,
  notes text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_customers_whatsapp on public.customers(whatsapp_number);
create index if not exists idx_customers_name on public.customers(full_name);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  preferred_date date,
  service_type text not null check (service_type in ('bridal_couture', 'groom_sherwani', 'custom_made', 'stitching_alteration')),
  notes text,
  status text not null check (status in ('new', 'contacted', 'converted', 'closed')) default 'new',
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 3. BOOKINGS & GARMENTS (5-Step Wizard)
-- ============================================================================
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text not null unique,
  customer_id uuid not null references public.customers(id) on delete restrict,
  booking_type text not null check (booking_type in ('custom_made', 'stitching_alteration')),
  current_step integer not null check (current_step between 1 and 5) default 1,
  status text not null check (status in ('draft', 'new', 'confirmed', 'cancelled')) default 'draft',
  promised_delivery_date date,
  subtotal numeric(12,2) not null default 0,
  discount numeric(12,2) not null default 0,
  total_amount numeric(12,2) not null default 0,
  advance_paid numeric(12,2) not null default 0,
  balance_due numeric(12,2) generated always as (greatest(total_amount - advance_paid, 0)) stored,
  payment_method text check (payment_method in ('cash', 'upi', 'card', 'bank_transfer')),
  notes text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_bookings_customer on public.bookings(customer_id);
create index if not exists idx_bookings_status on public.bookings(status);

create table if not exists public.booking_garments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  garment_type text not null,
  quantity integer not null check (quantity >= 1) default 1,
  design_style text,
  fabric_description text,
  unit_price numeric(12,2) not null default 0,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_booking_garments_booking on public.booking_garments(booking_id);

create table if not exists public.design_references (
  id uuid primary key default gen_random_uuid(),
  booking_garment_id uuid not null references public.booking_garments(id) on delete cascade,
  media_type text not null check (media_type in ('photo', 'video', 'voice')),
  storage_path text not null,
  file_name text,
  caption text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 4. MEASUREMENTS
-- ============================================================================
create table if not exists public.measurement_profiles (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  booking_garment_id uuid references public.booking_garments(id) on delete set null,
  garment_type text not null,
  measurements jsonb not null default '{}'::jsonb,
  custom_fields jsonb not null default '[]'::jsonb,
  notes text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create index if not exists idx_measurements_customer on public.measurement_profiles(customer_id);

-- ============================================================================
-- 5. INVENTORY, MATERIALS & PROCUREMENT
-- ============================================================================
create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  category text not null check (category in ('fabric', 'trim', 'embroidery', 'accessory')),
  unit text not null default 'meters',
  stock_qty numeric(12,2) not null default 0,
  reorder_level numeric(12,2) not null default 5,
  unit_cost numeric(12,2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.garment_materials (
  id uuid primary key default gen_random_uuid(),
  booking_garment_id uuid not null references public.booking_garments(id) on delete cascade,
  inventory_item_id uuid references public.inventory_items(id) on delete set null,
  custom_material_name text,
  quantity numeric(12,2) not null check (quantity > 0),
  unit text not null default 'meters',
  allocation_status text not null check (allocation_status in ('planned', 'allocated', 'consumed')) default 'planned',
  created_at timestamptz not null default now()
);

create table if not exists public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_person text,
  phone text,
  location text,
  specialty text,
  created_at timestamptz not null default now()
);

create table if not exists public.purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_number text not null unique,
  supplier_id uuid not null references public.suppliers(id) on delete restrict,
  inventory_item_id uuid references public.inventory_items(id) on delete set null,
  item_name text not null,
  quantity numeric(12,2) not null check (quantity > 0),
  unit_cost numeric(12,2) not null default 0,
  total_cost numeric(12,2) not null default 0,
  status text not null check (status in ('ordered', 'received', 'cancelled')) default 'ordered',
  ordered_at timestamptz not null default now(),
  received_at timestamptz
);

-- ============================================================================
-- 6. ORDERS & INDIVIDUAL GARMENT PRODUCTION
-- ============================================================================
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  booking_id uuid not null unique references public.bookings(id) on delete restrict,
  customer_id uuid not null references public.customers(id) on delete restrict,
  status text not null check (status in ('pending', 'in_production', 'ready', 'delivered', 'cancelled')) default 'pending',
  promised_delivery_date date,
  invoice_pdf_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.production_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  booking_garment_id uuid not null references public.booking_garments(id) on delete cascade,
  garment_label text not null,
  unit_index integer not null default 1,
  assigned_tailor_id uuid references public.profiles(id) on delete set null,
  stage text not null check (stage in ('cutting', 'stitching', 'embroidery', 'finishing', 'qc', 'ready')) default 'cutting',
  voice_note_path text,
  transcript text,
  updated_at timestamptz not null default now()
);

create index if not exists idx_production_order on public.production_items(order_id);
create index if not exists idx_production_stage on public.production_items(stage);

-- ============================================================================
-- 7. SETTINGS & NOTIFICATION LOGS
-- ============================================================================
create table if not exists public.shop_settings (
  id integer primary key default 1 check (id = 1),
  shop_name text not null default 'DESIGNER SHAAD',
  tagline text not null default 'Crafted for Your Most Beautiful Moments',
  phone text default '+91 8573095963',
  address text default 'Hazratganj, Lucknow, UP',
  gstin text,
  invoice_terms text default '50% advance required. Alterations complimentary within 14 days of delivery.',
  whatsapp_notifications_enabled boolean not null default true,
  n8n_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.notification_logs (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  recipient_phone text,
  payload jsonb not null default '{}'::jsonb,
  status text not null check (status in ('queued', 'sent', 'failed')) default 'queued',
  error_message text,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- 8. ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.appointments enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_garments enable row level security;
alter table public.design_references enable row level security;
alter table public.measurement_profiles enable row level security;
alter table public.inventory_items enable row level security;
alter table public.garment_materials enable row level security;
alter table public.suppliers enable row level security;
alter table public.purchase_orders enable row level security;
alter table public.orders enable row level security;
alter table public.production_items enable row level security;
alter table public.shop_settings enable row level security;
alter table public.notification_logs enable row level security;

-- Profiles
create policy "Staff can view active profiles"
  on public.profiles for select to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']));

create policy "Admin can manage profiles"
  on public.profiles for all to authenticated
  using (private.has_role(array['admin']))
  with check (private.has_role(array['admin']));

-- Appointments (Public website can INSERT, Staff can SELECT/UPDATE)
create policy "Public can submit appointment enquiries"
  on public.appointments for insert to anon, authenticated
  with check (true);

create policy "Staff can view appointments"
  on public.appointments for select to authenticated
  using (private.has_role(array['admin','manager','reception']));

create policy "Staff can update appointments"
  on public.appointments for update to authenticated
  using (private.has_role(array['admin','manager','reception']))
  with check (private.has_role(array['admin','manager','reception']));

-- Customers, Bookings, Garments, Measurements, Materials
create policy "Staff can manage customers"
  on public.customers for all to authenticated
  using (private.has_role(array['admin','manager','reception']))
  with check (private.has_role(array['admin','manager','reception']));

create policy "Staff can manage bookings"
  on public.bookings for all to authenticated
  using (private.has_role(array['admin','manager','reception']))
  with check (private.has_role(array['admin','manager','reception']));

create policy "Staff can manage booking garments"
  on public.booking_garments for all to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']))
  with check (private.has_role(array['admin','manager','reception']));

create policy "Staff can manage design references"
  on public.design_references for all to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']))
  with check (private.has_role(array['admin','manager','reception']));

create policy "Staff can manage measurements"
  on public.measurement_profiles for all to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']))
  with check (private.has_role(array['admin','manager','reception']));

create policy "Staff can manage inventory"
  on public.inventory_items for all to authenticated
  using (private.has_role(array['admin','manager','reception']))
  with check (private.has_role(array['admin','manager']));

create policy "Staff can manage garment materials"
  on public.garment_materials for all to authenticated
  using (private.has_role(array['admin','manager','reception']))
  with check (private.has_role(array['admin','manager','reception']));

create policy "Managers can manage suppliers"
  on public.suppliers for all to authenticated
  using (private.has_role(array['admin','manager']))
  with check (private.has_role(array['admin','manager']));

create policy "Managers can manage purchase orders"
  on public.purchase_orders for all to authenticated
  using (private.has_role(array['admin','manager']))
  with check (private.has_role(array['admin','manager']));

create policy "Staff can view orders"
  on public.orders for select to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']));

create policy "Reception and managers can manage orders"
  on public.orders for all to authenticated
  using (private.has_role(array['admin','manager','reception']))
  with check (private.has_role(array['admin','manager','reception']));

create policy "Staff can view and update production items"
  on public.production_items for select to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']));

create policy "Tailors and managers can update production items"
  on public.production_items for update to authenticated
  using (private.has_role(array['admin','manager','tailor']))
  with check (private.has_role(array['admin','manager','tailor']));

create policy "Admins and managers can insert production items"
  on public.production_items for insert to authenticated
  with check (private.has_role(array['admin','manager','reception']));

create policy "Staff can read shop settings"
  on public.shop_settings for select to authenticated
  using (private.has_role(array['admin','manager','reception','tailor']));

create policy "Admin can update shop settings"
  on public.shop_settings for all to authenticated
  using (private.has_role(array['admin']))
  with check (private.has_role(array['admin']));

create policy "Managers can read notification logs"
  on public.notification_logs for select to authenticated
  using (private.has_role(array['admin','manager']));

-- ============================================================================
-- 9. STORAGE BUCKETS & POLICIES
-- ============================================================================
insert into storage.buckets (id, name, public)
values
  ('design-references', 'design-references', false),
  ('production-voice-notes', 'production-voice-notes', false),
  ('invoices', 'invoices', false)
on conflict (id) do nothing;

create policy "Authenticated staff can read private media"
  on storage.objects for select to authenticated
  using (bucket_id in ('design-references', 'production-voice-notes', 'invoices'));

create policy "Authenticated staff can upload private media"
  on storage.objects for insert to authenticated
  with check (bucket_id in ('design-references', 'production-voice-notes', 'invoices'));

create policy "Authenticated staff can update private media"
  on storage.objects for update to authenticated
  using (bucket_id in ('design-references', 'production-voice-notes', 'invoices'))
  with check (bucket_id in ('design-references', 'production-voice-notes', 'invoices'));
