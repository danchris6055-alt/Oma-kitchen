-- =====================================================
-- OMA KITCHEN — DISABLE RLS SQL SCRIPT (RESOLVES INFINITE RECURSION)
-- =====================================================

-- Disable RLS on all tables to prevent any policy recursion or permission errors
alter table if exists public.profiles disable row level security;
alter table if exists public.food_items disable row level security;
alter table if exists public.orders disable row level security;
alter table if exists public.order_items disable row level security;
alter table if exists public.contact_messages disable row level security;
alter table if exists public.site_settings disable row level security;

-- Drop all existing policies on profiles and other tables
drop policy if exists "Allow all operations on food_items" on public.food_items;
drop policy if exists "Allow all operations on site_settings" on public.site_settings;
drop policy if exists "Allow all operations on orders" on public.orders;
drop policy if exists "Allow all operations on order_items" on public.order_items;
drop policy if exists "Allow all operations on contact_messages" on public.contact_messages;
drop policy if exists "Allow all operations on profiles" on public.profiles;
