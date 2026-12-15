-- Islamic Journey: skema awal.
-- Semua tabel memakai RLS. Tabel lisensi & pembelian TIDAK punya policy sehingga
-- hanya bisa diakses server lewat service role.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  created_at timestamptz not null default now()
);

create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null unique,
  status text not null default 'available' check (status in ('available', 'activated', 'revoked')),
  source text not null default 'manual',          -- 'manual' | 'lynk'
  order_ref text unique,
  buyer_email text,
  user_id uuid references auth.users on delete set null,
  activated_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists licenses_buyer_email_idx on public.licenses (lower(buyer_email)) where status = 'available';

create table if not exists public.entitlements (
  user_id uuid primary key references auth.users on delete cascade,
  license_id uuid references public.licenses on delete set null,
  plan text not null default 'lifetime',
  granted_at timestamptz not null default now(),
  revoked_at timestamptz
);

create table if not exists public.purchase_events (
  id bigint generated always as identity primary key,
  provider text not null,
  order_ref text not null,
  payload jsonb not null,
  parsed boolean not null default false,
  received_at timestamptz not null default now(),
  unique (provider, order_ref)
);

create table if not exists public.activation_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  ok boolean not null,
  at timestamptz not null default now()
);
create index if not exists activation_attempts_user_at on public.activation_attempts (user_id, at);

create table if not exists public.user_state (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.licenses enable row level security;
alter table public.entitlements enable row level security;
alter table public.purchase_events enable row level security;
alter table public.activation_attempts enable row level security;
alter table public.user_state enable row level security;

create policy "profil sendiri: baca" on public.profiles for select using (auth.uid() = id);
create policy "profil sendiri: ubah" on public.profiles for update using (auth.uid() = id);
create policy "profil sendiri: buat" on public.profiles for insert with check (auth.uid() = id);
create policy "hak akses sendiri: baca" on public.entitlements for select using (auth.uid() = user_id);
create policy "data sendiri: baca" on public.user_state for select using (auth.uid() = user_id);
-- Penulisan user_state hanya lewat /api/sync (service role) yang memeriksa lisensi.

-- Profil otomatis saat registrasi.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'name', ''), 80));
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
