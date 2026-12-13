create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  project_type text,
  budget text,
  location text,
  message text not null,
  status text not null default 'new' check (status in ('new','reviewed','archived')),
  created_at timestamptz not null default now()
);

alter table public.contact_inquiries enable row level security;

create policy "allow anonymous inserts"
  on public.contact_inquiries for insert
  to anon
  with check (true);
