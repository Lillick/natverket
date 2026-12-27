-- AFFÄRER + ANBUD – initial schema
-- Review and apply only after branch QA. No production changes are made by this file.

begin;

create table if not exists public.business_opportunities (
  id uuid primary key default gen_random_uuid(),
  source_kind text not null default 'public_procurement'
    check (source_kind in ('public_procurement','business_request','private_tender')),
  title text not null check (char_length(btrim(title)) between 5 and 180),
  buyer_name text,
  category text not null,
  description text not null default '',
  region text,
  deadline date,
  estimated_value_sek numeric(14,2) check (estimated_value_sek is null or estimated_value_sek >= 0),
  source_name text not null,
  source_notice_id text,
  source_url text not null check (source_url ~ '^https://'),
  publication_status text not null default 'draft'
    check (publication_status in ('draft','pending_review','published','closed','archived')),
  verified_at timestamptz,
  constraint business_opportunities_published_verified_check
    check (publication_status <> 'published' or verified_at is not null),
  last_checked_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists business_opportunities_source_notice_uidx
  on public.business_opportunities(source_name, source_notice_id)
  where source_notice_id is not null;
create index if not exists business_opportunities_public_deadline_idx
  on public.business_opportunities(publication_status, deadline);

create table if not exists public.opportunity_watchlists (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.tenant_organizations(id) on delete cascade,
  opportunity_id uuid not null references public.business_opportunities(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete restrict,
  status text not null default 'saved'
    check (status in ('saved','interested','not_relevant')),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, opportunity_id)
);

create table if not exists public.opportunity_partner_requests (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.tenant_organizations(id) on delete cascade,
  opportunity_id uuid not null references public.business_opportunities(id) on delete cascade,
  created_by uuid not null references auth.users(id) on delete restrict,
  needed_capabilities text not null check (char_length(btrim(needed_capabilities)) between 10 and 3000),
  region text,
  capacity_notes text not null default '',
  status text not null default 'pending'
    check (status in ('pending','reviewing','matched','closed')),
  contact_approved boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bid_workspaces (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.tenant_organizations(id) on delete cascade,
  opportunity_id uuid not null references public.business_opportunities(id) on delete restrict,
  title text not null,
  status text not null default 'reviewing'
    check (status in ('reviewing','preparing','ready_for_review','submitted','won','lost','withdrawn')),
  internal_notes text not null default '',
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id, opportunity_id)
);

create table if not exists public.bid_requirements (
  id uuid primary key default gen_random_uuid(),
  bid_workspace_id uuid not null references public.bid_workspaces(id) on delete cascade,
  requirement_text text not null check (char_length(btrim(requirement_text)) between 5 and 2000),
  requirement_type text not null default 'mandatory'
    check (requirement_type in ('mandatory','evaluation','administrative','other')),
  evidence_needed text not null default '',
  status text not null default 'not_checked'
    check (status in ('not_checked','met','missing','needs_review','not_applicable')),
  notes text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.business_opportunities enable row level security;
alter table public.opportunity_watchlists enable row level security;
alter table public.opportunity_partner_requests enable row level security;
alter table public.bid_workspaces enable row level security;
alter table public.bid_requirements enable row level security;

drop policy if exists business_opportunities_admin_all on public.business_opportunities;
create policy business_opportunities_admin_all on public.business_opportunities
  for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists business_opportunities_published_read on public.business_opportunities;
create policy business_opportunities_published_read on public.business_opportunities
  for select to anon, authenticated
  using (publication_status = 'published');

drop policy if exists opportunity_watchlists_org_access on public.opportunity_watchlists;
create policy opportunity_watchlists_org_access on public.opportunity_watchlists
  for all to authenticated
  using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id))
  with check (
    created_by = (select auth.uid())
    and public.is_org_manager(organization_id)
    and public.has_active_pro_subscription(organization_id)
  );

drop policy if exists opportunity_partner_requests_org_access on public.opportunity_partner_requests;
create policy opportunity_partner_requests_org_access on public.opportunity_partner_requests
  for all to authenticated
  using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id))
  with check (
    created_by = (select auth.uid())
    and public.is_org_manager(organization_id)
    and public.has_active_pro_subscription(organization_id)
  );

drop policy if exists opportunity_partner_requests_admin_all on public.opportunity_partner_requests;
create policy opportunity_partner_requests_admin_all on public.opportunity_partner_requests
  for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists bid_workspaces_org_access on public.bid_workspaces;
create policy bid_workspaces_org_access on public.bid_workspaces
  for all to authenticated
  using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id))
  with check (
    created_by = (select auth.uid())
    and public.is_org_manager(organization_id)
    and public.has_active_pro_subscription(organization_id)
  );

drop policy if exists bid_requirements_org_access on public.bid_requirements;
create policy bid_requirements_org_access on public.bid_requirements
  for all to authenticated
  using (
    exists (
      select 1 from public.bid_workspaces bw
      where bw.id = bid_workspace_id
        and public.is_org_manager(bw.organization_id)
        and public.has_active_pro_subscription(bw.organization_id)
    )
  )
  with check (
    exists (
      select 1 from public.bid_workspaces bw
      where bw.id = bid_workspace_id
        and public.is_org_manager(bw.organization_id)
        and public.has_active_pro_subscription(bw.organization_id)
    )
  );

revoke all on public.business_opportunities, public.opportunity_watchlists,
  public.opportunity_partner_requests, public.bid_workspaces, public.bid_requirements
  from anon, public;

grant insert, update, delete on public.business_opportunities to authenticated;
grant select (id, source_kind, title, buyer_name, category, description, region, deadline,
  estimated_value_sek, source_name, source_url, verified_at, publication_status)
  on public.business_opportunities to anon, authenticated;
grant select, insert, update, delete on public.opportunity_watchlists,
  public.opportunity_partner_requests, public.bid_workspaces, public.bid_requirements to authenticated;

commit;
