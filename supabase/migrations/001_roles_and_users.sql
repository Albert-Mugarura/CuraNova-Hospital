-- Run this in Supabase SQL Editor after the initial schema.
-- Adds Super Admin + staff roles and user-management support.

-- 1) Allow new roles
alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles
  add constraint profiles_role_check
  check (role in ('super_admin', 'admin', 'hr', 'receptionist', 'content_manager'));

-- 2) Optional active flag
alter table public.profiles add column if not exists is_active boolean not null default true;

-- 3) Make existing admin the super admin (adjust email if needed)
update public.profiles
set role = 'super_admin'
where email = 'info@curanovahospital.com';

-- 4) Helper functions
create or replace function public.is_super_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'super_admin' and is_active = true
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('super_admin', 'admin')
      and is_active = true
  );
$$;

create or replace function public.has_staff_role()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role in ('super_admin', 'admin', 'hr', 'receptionist', 'content_manager')
      and is_active = true
  );
$$;

-- 5) Profiles policies: super admin manages all profiles; staff can read own profile
drop policy if exists "Users can read own profile" on public.profiles;
drop policy if exists "Admins manage profiles" on public.profiles;

create policy "Users can read own profile" on public.profiles
  for select
  using (auth.uid() = id);

create policy "Super admin manage profiles" on public.profiles
  for all
  using (public.is_super_admin())
  with check (public.is_super_admin());

-- 6) Update admin policies to use helper (keeps existing behavior)
drop policy if exists "Admins manage jobs" on public.jobs;
create policy "Admins manage jobs" on public.jobs for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins read applications" on public.applications;
drop policy if exists "Admins update applications" on public.applications;
drop policy if exists "Admins delete applications" on public.applications;
create policy "Admins read applications" on public.applications for select using (public.is_admin());
create policy "Admins update applications" on public.applications for update using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete applications" on public.applications for delete using (public.is_admin());

drop policy if exists "Admins manage enquiries" on public.enquiries;
create policy "Admins manage enquiries" on public.enquiries for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins manage news" on public.news;
create policy "Admins manage news" on public.news for all
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins manage services" on public.services;
create policy "Admins manage services" on public.services for all
  using (public.is_admin())
  with check (public.is_admin());

-- 7) After running this, confirm:
-- select id, email, role, is_active from public.profiles;
