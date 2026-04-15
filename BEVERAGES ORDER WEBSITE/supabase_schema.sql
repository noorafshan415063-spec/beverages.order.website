-- Supabase schema for beverage delivery app

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- User profiles table (linked to auth.users)
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  delivery_address text,
  city text,
  state text,
  postal_code text,
  country text,
  updated_at timestamp with time zone default timezone('utc', now()),
  created_at timestamp with time zone default timezone('utc', now())
);

-- Driver table to store delivery partner info and current location
create table if not exists drivers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text,
  phone text,
  vehicle text,
  current_lat double precision,
  current_lng double precision,
  status text default 'available',
  updated_at timestamp with time zone default timezone('utc', now()),
  created_at timestamp with time zone default timezone('utc', now())
);

-- Orders placed by users
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending',
  delivery_address text not null,
  city text,
  state text,
  postal_code text,
  country text,
  phone text,
  total numeric(10,2) not null,
  assigned_driver_id uuid references drivers(id),
  eta timestamp with time zone,
  created_at timestamp with time zone default timezone('utc', now()),
  updated_at timestamp with time zone default timezone('utc', now())
);

-- Items inside an order
create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id text not null,
  product_name text not null,
  unit_price numeric(10,2) not null,
  quantity integer not null,
  created_at timestamp with time zone default timezone('utc', now())
);

-- Delivery logs for order events and driver actions
create table if not exists delivery_logs (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  driver_id uuid references drivers(id),
  status text not null,
  message text,
  location_lat double precision,
  location_lng double precision,
  created_at timestamp with time zone default timezone('utc', now())
);

-- Tracking points for driver movement and route history
create table if not exists tracking_points (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  driver_id uuid references drivers(id),
  lat double precision not null,
  lng double precision not null,
  recorded_at timestamp with time zone default timezone('utc', now())
);
