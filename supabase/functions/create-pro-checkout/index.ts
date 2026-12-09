import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://natverket-app.vercel.app",
  "https://natverket-git-improve-marketplace-pro-flow-naetverket.vercel.app",
]);
function cors(origin: string | null) {
  const allowed = origin && allowedOrigins.has(origin) ? origin : "https://natverket-app.vercel.app";
  return { "Access-Control-Allow-Origin": allowed, "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
}
const json = (body: unknown, status = 200, origin: string | null = null) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  try {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);

  const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
  const priceId = Deno.env.get("STRIPE_SOLO_PRICE_ID");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!stripeKey || !priceId || !supabaseUrl || !serviceKey) {
    return json({ error: "Stripe är inte färdigkonfigurerat. Kontrollera Supabase Function Secrets." }, 503, origin);
  }

  const token = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Du behöver logga in först." }, 401, origin);
  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
  const { data: authData, error: authError } = await admin.auth.getUser(token);
  if (authError || !authData.user) return json({ error: "Din inloggning är inte giltig. Logga in igen." }, 401, origin);

  let body: { organization_id?: string };
  try { body = await req.json(); } catch { return json({ error: "Ogiltig begäran." }, 400, origin); }
  const orgId = body.organization_id;
  if (!orgId) return json({ error: "Företagskonto saknas." }, 400, origin);

  const { data: membership, error: membershipError } = await admin.from("organization_memberships")
    .select("member_role,status").eq("organization_id", orgId).eq("user_id", authData.user.id).maybeSingle();
  if (membershipError || !membership || membership.status !== "active" || !["owner", "admin"].includes(membership.member_role)) {
    return json({ error: "Du saknar behörighet att starta abonnemang för företaget." }, 403, origin);
  }

  const { data: org, error: orgError } = await admin.from("tenant_organizations")
    .select("id,legal_name,display_name,stripe_customer_id,stripe_subscription_id,subscription_status")
    .eq("id", orgId).maybeSingle();
  if (orgError || !org) return json({ error: "Företagskontot kunde inte hittas." }, 404, origin);
  if (org.stripe_subscription_id && ["active", "trial", "past_due"].includes(org.subscription_status)) {
    return json({ error: "Företaget har redan ett abonnemang. Välj Hantera abonnemang." }, 409, origin);
  }

  let customerId = org.stripe_customer_id;
  if (!customerId) {
    const customerForm = new URLSearchParams();
    customerForm.set("name", org.legal_name || org.display_name || "NÄTVERKET PRO");
    if (authData.user.email) customerForm.set("email", authData.user.email);
    customerForm.set("metadata[organization_id]", orgId);
    customerForm.set("metadata[owner_user_id]", authData.user.id);
    const customerRes = await fetch("https://api.stripe.com/v1/customers", {
      method: "POST",
      headers: { Authorization: `Bearer ${stripeKey}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: customerForm,
    });
    const customer = await customerRes.json();
    if (!customerRes.ok || !customer.id) return json({ error: "Stripe kunde inte skapa kundkontot." }, 502, origin);
    customerId = customer.id;
    const { error: saveError } = await admin.from("tenant_organizations").update({ stripe_customer_id: customerId }).eq("id", orgId);
    if (saveError) return json({ error: "Kundkontot kunde inte kopplas till företaget." }, 500, origin);
  }

  const form = new URLSearchParams();
  form.set("mode", "subscription");
  form.set("customer", customerId);
  form.set("line_items[0][price]", priceId);
  form.set("line_items[0][quantity]", "1");
  form.set("billing_address_collection", "required");
  form.set("customer_update[address]", "auto");
  form.set("customer_update[name]", "auto");
  form.set("tax_id_collection[enabled]", "true");
  form.set("automatic_tax[enabled]", "true");
  form.set("success_url", "https://natverket-app.vercel.app/foretag.html?checkout=success");
  form.set("cancel_url", "https://natverket-app.vercel.app/foretag.html?checkout=cancelled");
  form.set("client_reference_id", orgId);
  form.set("metadata[organization_id]", orgId);
  form.set("subscription_data[metadata][organization_id]", orgId);

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${stripeKey}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
  });
  const session = await response.json();
  if (!response.ok || !session.url) return json({ error: "Stripe kunde inte starta betalningen.", details: session.error?.message }, 502, origin);
  return json({ url: session.url });
  } catch (error) {
    console.error("create-pro-checkout unhandled error:", error);
    return json({ error: "Ett internt fel uppstod när betalningen skulle startas.", details: error instanceof Error ? error.message : String(error) }, 500, req.headers.get("origin"));
  }
});