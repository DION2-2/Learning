create extension if not exists pgcrypto;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text not null,
  party_size integer not null check (party_size > 0),
  booking_date date not null,
  booking_time time not null,
  special_request text,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  cancelled_at timestamptz
);

create index if not exists bookings_date_time_idx
  on public.bookings (booking_date, booking_time);

create index if not exists bookings_status_idx
  on public.bookings (status);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists bookings_set_updated_at on public.bookings;

create trigger bookings_set_updated_at
before update on public.bookings
for each row
execute function public.set_updated_at();

revoke all on public.bookings from anon;
revoke all on public.bookings from authenticated;

alter table public.bookings enable row level security;

drop policy if exists "No direct client access to bookings" on public.bookings;

create policy "No direct client access to bookings"
on public.bookings
as restrictive
for all
to anon, authenticated
using (false)
with check (false);
