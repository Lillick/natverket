-- AI HQ: isolated private workspace schema.
-- Apply ONLY to a brand-new, dedicated AI HQ Supabase project.
-- Do not run against NÄTVERKET or HÄNG.
create extension if not exists pgcrypto;

create table if not exists public.ai_hq_tasks (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 1 and 240),
  description text not null default '' check (char_length(description) <= 5000),
  department text not null default 'Research' check (department in ('COO','Research','Analysis','Sales','Web','Marketing','Finance','QA')),
  status text not null default 'planned' check (status in ('planned','in_progress','blocked','done','cancelled')),
  priority text not null default 'normal' check (priority in ('low','normal','high','urgent')),
  due_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_hq_leads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  company_name text not null check (char_length(company_name) between 1 and 200),
  website text,
  source_url text,
  evidence text not null default '' check (char_length(evidence) <= 5000),
  stage text not null default 'research' check (stage in ('research','qualified','draft','approved','contacted','meeting','customer','closed')),
  next_action text,
  next_action_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_hq_approvals (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  action_type text not null check (action_type in ('outreach','publish','quote','invoice','purchase','production_change','other')),
  title text not null check (char_length(title) between 1 and 240),
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'pending' check (status in ('pending','approved','rejected','expired')),
  decided_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_hq_finance_entries (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  entry_type text not null check (entry_type in ('revenue','cost','forecast')),
  description text not null check (char_length(description) between 1 and 240),
  amount_ore bigint not null check (amount_ore >= 0),
  currency text not null default 'SEK' check (currency = 'SEK'),
  occurred_on date not null default current_date,
  status text not null default 'draft' check (status in ('draft','confirmed','paid','cancelled')),
  created_at timestamptz not null default now()
);


create table if not exists public.ai_hq_jobs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  agent_role text not null check (agent_role in ('COO','Research','Analysis','Sales','Web','Marketing','Finance','QA')),
  task_name text not null check (char_length(task_name) between 1 and 240),
  input jsonb not null default '{}'::jsonb,
  output jsonb,
  status text not null default 'queued' check (status in ('queued','running','needs_approval','succeeded','failed','cancelled')),
  attempts integer not null default 0 check (attempts between 0 and 5),
  scheduled_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz,
  error_summary text check (error_summary is null or char_length(error_summary) <= 1000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_hq_activity (
  id bigint generated always as identity primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  actor text not null default 'system',
  event_type text not null,
  summary text not null check (char_length(summary) between 1 and 1000),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists ai_hq_tasks_owner_status_idx on public.ai_hq_tasks(owner_id,status,created_at desc);
create index if not exists ai_hq_leads_owner_stage_idx on public.ai_hq_leads(owner_id,stage,created_at desc);
create index if not exists ai_hq_approvals_owner_status_idx on public.ai_hq_approvals(owner_id,status,created_at desc);
create index if not exists ai_hq_finance_owner_date_idx on public.ai_hq_finance_entries(owner_id,occurred_on desc);
create index if not exists ai_hq_jobs_owner_status_idx on public.ai_hq_jobs(owner_id,status,scheduled_at);
create index if not exists ai_hq_activity_owner_created_idx on public.ai_hq_activity(owner_id,created_at desc);

alter table public.ai_hq_tasks enable row level security;
alter table public.ai_hq_leads enable row level security;
alter table public.ai_hq_approvals enable row level security;
alter table public.ai_hq_finance_entries enable row level security;
alter table public.ai_hq_activity enable row level security;
alter table public.ai_hq_jobs enable row level security;

-- Tables are accessed through the owner-verified server API only.
-- No direct Data API grants are issued to anon/authenticated.
revoke all on public.ai_hq_tasks, public.ai_hq_leads, public.ai_hq_approvals,
  public.ai_hq_finance_entries, public.ai_hq_activity, public.ai_hq_jobs from anon, authenticated;

-- Defense in depth if direct grants are deliberately added in a later reviewed migration.
create policy "owner reads own AI HQ tasks" on public.ai_hq_tasks for select to authenticated using ((select auth.uid()) = owner_id);
create policy "owner inserts own AI HQ tasks" on public.ai_hq_tasks for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "owner updates own AI HQ tasks" on public.ai_hq_tasks for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "owner deletes own AI HQ tasks" on public.ai_hq_tasks for delete to authenticated using ((select auth.uid()) = owner_id);

create policy "owner reads own AI HQ leads" on public.ai_hq_leads for select to authenticated using ((select auth.uid()) = owner_id);
create policy "owner inserts own AI HQ leads" on public.ai_hq_leads for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "owner updates own AI HQ leads" on public.ai_hq_leads for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "owner deletes own AI HQ leads" on public.ai_hq_leads for delete to authenticated using ((select auth.uid()) = owner_id);

create policy "owner reads own AI HQ approvals" on public.ai_hq_approvals for select to authenticated using ((select auth.uid()) = owner_id);
create policy "owner inserts own AI HQ approvals" on public.ai_hq_approvals for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "owner updates own AI HQ approvals" on public.ai_hq_approvals for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "owner deletes own AI HQ approvals" on public.ai_hq_approvals for delete to authenticated using ((select auth.uid()) = owner_id);

create policy "owner reads own AI HQ finance" on public.ai_hq_finance_entries for select to authenticated using ((select auth.uid()) = owner_id);
create policy "owner inserts own AI HQ finance" on public.ai_hq_finance_entries for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "owner updates own AI HQ finance" on public.ai_hq_finance_entries for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "owner deletes own AI HQ finance" on public.ai_hq_finance_entries for delete to authenticated using ((select auth.uid()) = owner_id);

create policy "owner reads own AI HQ jobs" on public.ai_hq_jobs for select to authenticated using ((select auth.uid()) = owner_id);
create policy "owner inserts own AI HQ jobs" on public.ai_hq_jobs for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "owner updates own AI HQ jobs" on public.ai_hq_jobs for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "owner deletes own AI HQ jobs" on public.ai_hq_jobs for delete to authenticated using ((select auth.uid()) = owner_id);

create policy "owner reads own AI HQ activity" on public.ai_hq_activity for select to authenticated using ((select auth.uid()) = owner_id);
create policy "owner inserts own AI HQ activity" on public.ai_hq_activity for insert to authenticated with check ((select auth.uid()) = owner_id);

comment on table public.ai_hq_tasks is 'Private AI HQ task queue. Separate from NÄTVERKET and HÄNG.';
comment on table public.ai_hq_leads is 'Private AI HQ prospect CRM. Contact actions require explicit owner approval.';
comment on table public.ai_hq_approvals is 'Owner approval ledger. An approved row is not itself an external action.';
comment on table public.ai_hq_finance_entries is 'Planning ledger only; not statutory bookkeeping or invoicing.';
comment on table public.ai_hq_jobs is 'Private AI agent work queue. No worker or model runtime is activated until separately configured.';
comment on table public.ai_hq_activity is 'Append-only event log for owner-visible AI HQ activity.';
