-- NÄTVERKET PRO billing foundation (apply only after review/approval)
alter table public.tenant_organizations
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists stripe_price_id text,
  add column if not exists stripe_checkout_session_id text,
  add column if not exists subscription_current_period_end timestamptz,
  add column if not exists subscription_cancel_at_period_end boolean not null default false;

create unique index if not exists tenant_organizations_stripe_customer_uidx
  on public.tenant_organizations (stripe_customer_id)
  where stripe_customer_id is not null;
create unique index if not exists tenant_organizations_stripe_subscription_uidx
  on public.tenant_organizations (stripe_subscription_id)
  where stripe_subscription_id is not null;

create table if not exists public.stripe_webhook_events (
  id text primary key,
  event_type text not null,
  processed_at timestamptz not null default now()
);
alter table public.stripe_webhook_events enable row level security;
revoke all on table public.stripe_webhook_events from anon, authenticated;
grant all on table public.stripe_webhook_events to service_role;
