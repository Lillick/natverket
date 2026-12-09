import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const hex = (bytes: Uint8Array) => Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
const constantTimeEqual = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
};
async function validSignature(payload: string, header: string, secret: string) {
  const parts = header.split(",").map((x) => x.trim());
  const timestamp = parts.find((x) => x.startsWith("t="))?.slice(2);
  const signatures = parts.filter((x) => x.startsWith("v1=")).map((x) => x.slice(3));
  if (!timestamp || !signatures.length || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = hex(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${timestamp}.${payload}`))));
  return signatures.some((sig) => constantTimeEqual(sig, digest));
}
function normalizeStatus(status: string) {
  if (status === "active") return "active";
  if (status === "trialing") return "trial";
  if (status === "past_due" || status === "unpaid") return "past_due";
  if (status === "canceled") return "cancelled";
  return "suspended";
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const secret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!secret || !stripeKey || !url || !serviceKey) return new Response("Webhook not configured", { status: 503 });

  const raw = await req.text();
  if (!await validSignature(raw, req.headers.get("stripe-signature") || "", secret)) return new Response("Invalid signature", { status: 400 });
  let event: any;
  try { event = JSON.parse(raw); } catch { return new Response("Invalid JSON", { status: 400 }); }
  if (!event.id || !event.type) return new Response("Invalid event", { status: 400 });

  const admin = createClient(url, serviceKey, { auth: { persistSession: false } });
  const { error: insertError } = await admin.from("stripe_webhook_events").insert({ event_id: event.id, event_type: event.type });
  if (insertError?.code === "23505") {
    const { data: prior } = await admin.from("stripe_webhook_events").select("processed_at").eq("event_id", event.id).maybeSingle();
    if (prior?.processed_at) return new Response(JSON.stringify({ received: true, duplicate: true }), { headers: { "Content-Type": "application/json" } });
  } else if (insertError) {
    return new Response("Could not record event", { status: 500 });
  }

  try {
    const obj = event.data?.object || {};
    let sub: any = null;
    let orgId: string | null = obj.metadata?.organization_id || obj.client_reference_id || null;
    let customerId: string | null = typeof obj.customer === "string" ? obj.customer : obj.customer?.id || null;

    if (event.type.startsWith("customer.subscription.")) {
      sub = obj;
    } else if (event.type === "checkout.session.completed" || event.type === "invoice.paid" || event.type === "invoice.payment_succeeded" || event.type === "invoice.payment_failed") {
      const subId = typeof obj.subscription === "string" ? obj.subscription : obj.subscription?.id;
      if (subId) {
        const response = await fetch(`https://api.stripe.com/v1/subscriptions/${subId}`, {
          headers: { Authorization: `Bearer ${stripeKey}` },
        });
        if (!response.ok) throw new Error("Could not retrieve Stripe subscription");
        sub = await response.json();
      }
    }

    if (sub) {
      orgId = orgId || sub.metadata?.organization_id || null;
      customerId = customerId || (typeof sub.customer === "string" ? sub.customer : sub.customer?.id || null);
    }
    if (!orgId && customerId) {
      const { data } = await admin.from("tenant_organizations").select("id").eq("stripe_customer_id", customerId).maybeSingle();
      orgId = data?.id || null;
    }

    if (orgId && (sub || event.type === "invoice.payment_failed")) {
      const status = event.type === "invoice.payment_failed" ? "past_due" : normalizeStatus(sub?.status || "incomplete");
      const plan = ["active", "trial", "past_due"].includes(status) ? "pro" : "free";
      const patch: Record<string, unknown> = {
        subscription_plan: plan,
        subscription_status: status,
        subscription_cancel_at_period_end: Boolean(sub?.cancel_at_period_end),
      };
      if (customerId) patch.stripe_customer_id = customerId;
      if (sub?.id) patch.stripe_subscription_id = sub.id;
      if (sub?.current_period_end) patch.subscription_current_period_end = new Date(sub.current_period_end * 1000).toISOString();
      if (event.type === "customer.subscription.deleted") {
        patch.subscription_plan = "free";
        patch.subscription_status = "cancelled";
      }
      const { error } = await admin.from("tenant_organizations").update(patch).eq("id", orgId);
      if (error) throw error;
    }

    await admin.from("stripe_webhook_events").update({ processed_at: new Date().toISOString() }).eq("event_id", event.id);
    return new Response(JSON.stringify({ received: true }), { headers: { "Content-Type": "application/json" } });
  } catch (_error) {
    await admin.from("stripe_webhook_events").delete().eq("event_id", event.id);
    return new Response("Webhook processing failed", { status: 500 });
  }
});
