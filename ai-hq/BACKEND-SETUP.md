# AI HQ – backend setup and activation

**Current state:** backend code and database migration prepared; not connected to a live AI HQ database yet.

## Isolation rule
Create a brand-new Supabase project dedicated to AI HQ. Never select, pause, repurpose, or migrate NÄTVERKET or HÄNG. The owner has previously reached the two-project Free-tier organization limit, so project creation may require a deliberate decision about a separate organization or a paid plan. Do not incur a cost without explicit approval.

## Required Vercel environment variables
Set these for the AI HQ project only, in Vercel Project → Settings → Environment Variables:
- `SUPABASE_URL`: URL of the dedicated AI HQ Supabase project.
- `SUPABASE_ANON_KEY`: publishable/anon key for that project.
- `SUPABASE_SERVICE_ROLE_KEY`: secret service-role key. Server-side only; never prefix with `NEXT_PUBLIC_`, never put in HTML, Git, screenshots, or chat.
- `AI_HQ_OWNER_USER_ID`: exact UUID of the owner's Supabase Auth user. Must be obtained from the authenticated account, never guessed.

Do not populate these with NÄTVERKET or HÄNG credentials.

## Database installation
1. Create the separate AI HQ project after confirming a no-cost path and region.
2. Enable email/password Auth; disable public sign-ups after creating the owner account.
3. Apply `supabase/migrations/202612170001_ai_hq_private_workspace.sql` in the new project's SQL editor.
4. Confirm all five tables have RLS enabled and no anon/authenticated grants.
5. Add the four environment variables to Vercel; redeploy after verifying names and scopes.
6. Test with owner, a second authenticated account, and an unauthenticated request. Only the owner should receive data.
7. Do not load real customer, bank, or accounting data until restore and access tests pass.

## Server API
- `GET /api/ai-hq-health` reports configuration presence only.
- `GET /api/ai-hq-data?resource=tasks|leads|approvals|finance|jobs`
- `POST /api/ai-hq-data?resource=tasks|leads|approvals|finance`
- `PATCH /api/ai-hq-data?resource=...&id=<uuid>`
- `DELETE /api/ai-hq-data?resource=...&id=<uuid>`

Every request requires `Authorization: Bearer <Supabase access token>`. The server validates the token with Supabase Auth, compares its user ID to `AI_HQ_OWNER_USER_ID`, and only then uses the server-only secret key. Missing configuration fails closed with HTTP 503. Non-owner sessions receive HTTP 403.

## Important boundaries
- This API persists owner workspace records; it does not run AI agents.
- Approval records are a ledger only. They do not send email, publish content, issue invoices, buy services, or make production changes.
- Finance entries are planning data, not statutory bookkeeping.
- No AI provider key or model runtime is configured yet. Agent jobs can be persisted once the database is connected, but no worker executes them yet.
- Keep secrets out of Git and browser code.
