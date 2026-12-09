import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://natverket-app.vercel.app",
  "https://natverket-59vimvjj8-naetverket.vercel.app",
]);
function cors(origin: string | null) {
  const allowed = origin && allowedOrigins.has(origin) ? origin : "https://natverket-app.vercel.app";
  return { "Access-Control-Allow-Origin": allowed, "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
}
const json = (body: unknown, status=200, origin: string|null=null) => new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type":"application/json" } });

Deno.serve(async (req) => {
  const origin=req.headers.get("origin");
  if(req.method==="OPTIONS") return new Response("ok",{headers:cors(origin)});
  if(req.method!=="POST") return json({error:"Method not allowed"},405,origin);
  const secret=Deno.env.get("STRIPE_SECRET_KEY");
  const taxRate=Deno.env.get("STRIPE_TAX_RATE_ID");
  if(!secret || !taxRate) return json({error:"Stripe är inte färdigkonfigurerat. STRIPE_SECRET_KEY och STRIPE_TAX_RATE_ID krävs."},503,origin);
  const auth=req.headers.get("Authorization");
  if(!auth?.startsWith("Bearer ")) return json({error:"Unauthorized"},401,origin);
  const url=Deno.env.get("SUPABASE_URL")!, anon=Deno.env.get("SUPABASE_ANON_KEY")!, service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const userClient=createClient(url,anon,{global:{headers:{Authorization:auth}}});
  const {data:{user},error:userError}=await userClient.auth.getUser();
  if(userError || !user) return json({error:"Unauthorized"},401,origin);
  let body: {organization_id?:string};
  try { body=await req.json(); } catch { return json({error:"Ogiltig begäran"},400,origin); }
  const organizationId=body.organization_id;
  if(!organizationId) return json({error:"Företagskonto saknas"},400,origin);
  const admin=createClient(url,service);
  const {data:membership,error:membershipError}=await admin.from("organization_memberships")
    .select("member_role,status,tenant_organizations(id,display_name,stripe_customer_id,subscription_status,stripe_subscription_id)")
    .eq("organization_id",organizationId).eq("user_id",user.id).eq("status","active").maybeSingle();
  if(membershipError || !membership || !["owner","admin"].includes(membership.member_role))
    return json({error:"Du saknar behörighet att starta abonnemang för företaget"},403,origin);
  const org=membership.tenant_organizations as any;
  if(org.stripe_subscription_id && ["active","past_due"].includes(org.subscription_status))
    return json({error:"Företaget har redan ett abonnemang. Använd Hantera abonnemang."},409,origin);
  const form=new URLSearchParams();
  form.set("mode","subscription");
  form.set("line_items[0][price_data][currency]","sek");
  form.set("line_items[0][price_data][unit_amount]","9900");
  form.set("line_items[0][price_data][tax_behavior]","exclusive");
  form.set("line_items[0][price_data][recurring][interval]","month");
  form.set("line_items[0][price_data][product_data][name]","NÄTVERKET PRO Solo");
  form.set("line_items[0][price_data][product_data][description]","CRM för småföretag – kundregister, affärer och uppgifter.");
  form.set("line_items[0][tax_rates][0]",taxRate);
  form.set("client_reference_id",organizationId);
  form.set("billing_address_collection","required");
  form.set("tax_id_collection[enabled]","true");
  form.set("metadata[organization_id]",organizationId);
  form.set("metadata[plan]","pro");
  form.set("subscription_data[metadata][organization_id]",organizationId);
  form.set("subscription_data[metadata][plan]","pro");
  const siteBase=origin && allowedOrigins.has(origin) ? origin : "https://natverket-app.vercel.app";
  form.set("success_url",siteBase+"/foretag.html?checkout=success");
  form.set("cancel_url",siteBase+"/foretag.html?checkout=cancelled");
  if(org.stripe_customer_id) form.set("customer",org.stripe_customer_id);
  else if(user.email) form.set("customer_email",user.email);
  const response=await fetch("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{Authorization:`Bearer ${secret}`,"Content-Type":"application/x-www-form-urlencoded"},body:form});
  const result=await response.json();
  if(!response.ok || !result.url) return json({error:"Stripe kunde inte skapa betalningssessionen"},502,origin);
  await admin.from("tenant_organizations").update({stripe_checkout_session_id:result.id}).eq("id",organizationId);
  return json({url:result.url},200,origin);
});
