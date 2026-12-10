# Stripe – NÄTVERKET PRO

## Status
Integration source is prepared in the development branch only. It is not deployed to the production Supabase project and no live payment can be taken yet.

## Stripe configuration required
Add these values as Supabase Edge Function secrets (never commit them to GitHub or paste them into chat):

- `STRIPE_SECRET_KEY`: use the Stripe **test** secret key while testing.
- `STRIPE_WEBHOOK_SECRET`: signing secret for the webhook endpoint.
- `STRIPE_TAX_RATE_ID`: Stripe Tax Rate ID for Swedish VAT at 25% (the Solo price is 99 SEK/month excluding VAT).

## Edge Functions
Deploy these functions after applying the SQL in `supabase/sql/stripe_pro_billing.sql`:

- `create-pro-checkout` (JWT required)
- `stripe-portal` (JWT required)
- `stripe-webhook` (JWT not required; verifies Stripe signature itself)

Webhook endpoint:
`https://xocavmntkdwwukcrrzml.supabase.co/functions/v1/stripe-webhook`

Subscribe to:
- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded` (and `invoice.paid` when enabled)
- `invoice.payment_failed`

## Database enforcement (staged)

`supabase/sql/pro_subscription_rls.sql` adds a database-level paid-plan check to every CRM read/write policy and preserves `created_by` when records are edited. It is staged on the development branch only and must be reviewed/applied as part of the approved production release. Until then, the current subscription gate in the page is a user-interface gate, not a complete database entitlement boundary.

## Commercial behavior
Solo is the only plan exposed for checkout: 99 SEK/month + 25% VAT. Other tiers remain unavailable until their features are implemented. The checkout requires a signed-in organization owner/admin. Stripe webhook events, not the browser redirect, activate or change the subscription.

## Release checklist
1. Apply reviewed SQL migration.
2. Add secrets in Supabase.
3. Deploy the three functions.
4. Configure the Stripe webhook in test mode.
5. Test successful checkout, failed payment, cancellation, portal, and tenant isolation.
6. Only then enable live keys and approve production release.
