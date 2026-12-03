-- ============================================================================
-- Jalankan SQL ini di Supabase -> SQL Editor -> New Query
-- ============================================================================

create table if not exists public.portfolio (
  id bigint primary key,
  title text not null,
  category text not null,
  location text default '',
  year text default '',
  area text default '',
  description text default '',
  image text default 'assets/portfolio_1.png',
  featured boolean default false,
  visible boolean default true,
  tags jsonb default '[]'::jsonb,
  sort_order integer default 0,
  updated_at timestamptz default now()
);

-- Aktifkan Row Level Security (RLS)
alter table public.portfolio enable row level security;

-- 1. Siapa saja (Customer) boleh MELIHAT portofolio
create policy "Public can view portfolio"
  on public.portfolio for select
  using (true);

-- 2. Hanya Owner yang sudah login (authenticated) boleh TAMBAH / EDIT / HAPUS
create policy "Authenticated owner can insert"
  on public.portfolio for insert
  to authenticated
  with check (true);

create policy "Authenticated owner can update"
  on public.portfolio for update
  to authenticated
  using (true);

create policy "Authenticated owner can delete"
  on public.portfolio for delete
  to authenticated
  using (true);
