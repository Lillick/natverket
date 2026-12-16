create table if not exists public.person_applications (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text,
  email text not null,
  phone text,
  city text,
  interest_category text,
  work_type text,
  availability text,
  experience text,
  status text not null default 'pending'
    check (status in ('pending','reviewing','approved','rejected','withdrawn')),
  privacy_notice_version text not null,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles(id) on delete set null,
  review_notes text
);

create index if not exists person_applications_submitted_at_idx
  on public.person_applications(submitted_at desc);
create index if not exists person_applications_email_idx
  on public.person_applications(lower(email));

alter table public.person_applications enable row level security;

drop policy if exists "Admins manage person applications" on public.person_applications;
create policy "Admins manage person applications"
on public.person_applications
for all to authenticated
using (private.is_admin())
with check (private.is_admin());

grant select, insert, update, delete on public.person_applications to authenticated;
revoke all on public.person_applications from anon, public;
