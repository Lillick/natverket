-- NÄTVERKET PRO: enforce active paid subscription at the database boundary.
-- Stage this migration for review. Do NOT apply to production until the release is approved.
-- Expected behavior: only active PRO tenants can access CRM; only owner/admin can write.
-- Stripe webhook remains the source of truth for subscription_plan/status.

begin;

create or replace function public.has_active_pro_subscription(p_organization_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.tenant_organizations o
    where o.id = p_organization_id
      and o.subscription_plan = 'pro'
      and o.subscription_status = 'active'
  );
$$;

revoke all on function public.has_active_pro_subscription(uuid) from public, anon;
grant execute on function public.has_active_pro_subscription(uuid) to authenticated, service_role;

-- Preserve original creator attribution on every CRM edit.
create or replace function public.crm_preserve_created_by()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.created_by := old.created_by;
  return new;
end;
$$;

revoke all on function public.crm_preserve_created_by() from public, anon, authenticated;

drop trigger if exists crm_contacts_preserve_created_by on public.crm_contacts;
create trigger crm_contacts_preserve_created_by
before update on public.crm_contacts
for each row execute function public.crm_preserve_created_by();

drop trigger if exists crm_leads_preserve_created_by on public.crm_leads;
create trigger crm_leads_preserve_created_by
before update on public.crm_leads
for each row execute function public.crm_preserve_created_by();

drop trigger if exists crm_tasks_preserve_created_by on public.crm_tasks;
create trigger crm_tasks_preserve_created_by
before update on public.crm_tasks
for each row execute function public.crm_preserve_created_by();

-- Contacts
drop policy if exists crm_contacts_manager_read on public.crm_contacts;
create policy crm_contacts_manager_read on public.crm_contacts
for select to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_contacts_manager_insert on public.crm_contacts;
create policy crm_contacts_manager_insert on public.crm_contacts
for insert to authenticated
with check (created_by = (select auth.uid()) and public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_contacts_manager_update on public.crm_contacts;
create policy crm_contacts_manager_update on public.crm_contacts
for update to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id))
with check (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_contacts_manager_delete on public.crm_contacts;
create policy crm_contacts_manager_delete on public.crm_contacts
for delete to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

-- Leads
drop policy if exists crm_leads_manager_read on public.crm_leads;
create policy crm_leads_manager_read on public.crm_leads
for select to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_leads_manager_insert on public.crm_leads;
create policy crm_leads_manager_insert on public.crm_leads
for insert to authenticated
with check (created_by = (select auth.uid()) and public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_leads_manager_update on public.crm_leads;
create policy crm_leads_manager_update on public.crm_leads
for update to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id))
with check (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_leads_manager_delete on public.crm_leads;
create policy crm_leads_manager_delete on public.crm_leads
for delete to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

-- Tasks
drop policy if exists crm_tasks_manager_read on public.crm_tasks;
create policy crm_tasks_manager_read on public.crm_tasks
for select to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_tasks_manager_insert on public.crm_tasks;
create policy crm_tasks_manager_insert on public.crm_tasks
for insert to authenticated
with check (created_by = (select auth.uid()) and public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_tasks_manager_update on public.crm_tasks;
create policy crm_tasks_manager_update on public.crm_tasks
for update to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id))
with check (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_tasks_manager_delete on public.crm_tasks;
create policy crm_tasks_manager_delete on public.crm_tasks
for delete to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

-- Activity log
drop policy if exists crm_activities_manager_read on public.crm_activities;
create policy crm_activities_manager_read on public.crm_activities
for select to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_activities_manager_insert on public.crm_activities;
create policy crm_activities_manager_insert on public.crm_activities
for insert to authenticated
with check (created_by = (select auth.uid()) and public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

drop policy if exists crm_activities_manager_delete on public.crm_activities;
create policy crm_activities_manager_delete on public.crm_activities
for delete to authenticated
using (public.is_org_manager(organization_id) and public.has_active_pro_subscription(organization_id));

commit;
