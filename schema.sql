-- ECOSPARK NEXUS initial database schema
-- Run this file in Supabase SQL Editor after creating your project.
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'staff' check (role in ('admin','manager','staff')),
  created_at timestamptz not null default now()
);

create table if not exists public.departments (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.employees (
  id uuid primary key default gen_random_uuid(),
  employee_code text not null unique,
  full_name text not null,
  email text,
  department_id uuid references public.departments(id) on delete set null,
  job_title text,
  employment_status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text default '',
  status text not null default 'planning',
  progress integer not null default 0 check (progress between 0 and 100),
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  company text,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  name text not null,
  quantity integer not null default 0 check (quantity >= 0),
  unit_price numeric(12,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  transaction_type text not null check (transaction_type in ('income','expense')),
  description text not null,
  amount numeric(14,2) not null check (amount >= 0),
  transaction_date date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text,
  entity_id text,
  created_at timestamptz not null default now()
);

-- Enable RLS. Production policies should be tailored to the organization's
-- roles and data-access requirements before real business data is entered.
alter table public.profiles enable row level security;
alter table public.departments enable row level security;
alter table public.employees enable row level security;
alter table public.projects enable row level security;
alter table public.customers enable row level security;
alter table public.products enable row level security;
alter table public.transactions enable row level security;
alter table public.activity_logs enable row level security;

-- Users can read and update their own profile.
create policy "Users can read own profile" on public.profiles
  for select to authenticated using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Authenticated workspace members can read operational records.
create policy "Authenticated read departments" on public.departments
  for select to authenticated using (true);
create policy "Authenticated read employees" on public.employees
  for select to authenticated using (true);
create policy "Authenticated read projects" on public.projects
  for select to authenticated using (true);
create policy "Authenticated read customers" on public.customers
  for select to authenticated using (true);
create policy "Authenticated read products" on public.products
  for select to authenticated using (true);
create policy "Authenticated read transactions" on public.transactions
  for select to authenticated using (true);
create policy "Authenticated read activity logs" on public.activity_logs
  for select to authenticated using (true);

-- NOTE: Add carefully scoped INSERT/UPDATE/DELETE policies for admin/manager
-- roles before enabling production writes. Do not disable RLS to make errors disappear.
