-- CuraNova Hospital admin portal schema
-- Run this in Supabase SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text,
  role text not null default 'admin' check (role in ('admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id bigint generated always as identity primary key,
  title text not null,
  department text,
  job_type text default 'Full-time',
  deadline text,
  description text,
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id bigint generated always as identity primary key,
  job_id bigint references public.jobs(id) on delete set null,
  position text not null,
  full_name text not null,
  email text not null,
  phone text,
  qualifications text,
  experience text,
  cover_letter text,
  cv_path text,
  documents_path text,
  status text not null default 'New' check (status in ('New','Shortlisted','Interview','Rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  name text not null,
  email text,
  phone text,
  subject text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.news (
  id bigint generated always as identity primary key,
  title text not null,
  category text,
  excerpt text,
  content text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.enquiries enable row level security;
alter table public.news enable row level security;
alter table public.services enable row level security;

-- Public can read open jobs and published news
create policy "Public read open jobs" on public.jobs for select using (status = 'open');
create policy "Public read published news" on public.news for select using (published = true);

-- Public can submit applications and enquiries
create policy "Public insert applications" on public.applications for insert with check (true);
create policy "Public insert enquiries" on public.enquiries for insert with check (true);

-- Helper to avoid RLS recursion on profiles
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Profiles: users can read their own profile; admins can manage profiles
create policy "Users can read own profile" on public.profiles
  for select
  using (auth.uid() = id);

create policy "Admins manage profiles" on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage jobs" on public.jobs for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "Admins read applications" on public.applications for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
create policy "Admins update applications" on public.applications for update
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));
create policy "Admins delete applications" on public.applications for delete
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "Admins manage enquiries" on public.enquiries for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "Admins manage news" on public.news for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "Admins manage services" on public.services for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

-- STORAGE (create bucket in UI named: applications)
-- In Storage > applications bucket policies, allow:
--  - public insert (for applicant uploads)
--  - admin read

-- After creating the admin auth user in Supabase Auth (info@curanovahospital.com),
-- insert the profile row (replace USER_UUID):
-- insert into public.profiles (id, email, full_name, role)
-- values ('USER_UUID', 'info@curanovahospital.com', 'CuraNova Admin', 'admin');
