import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const enc=new TextEncoder();
function hex(bytes:Uint8Array){return [...bytes].map(b=>b.toString(16).padStart(2,"0")).join("");}
async function verify(raw:string,header:string,secret:string){
 const parts=Object.fromEntries(header.split(",").map(x=>{const i=x.indexOf("=");return [x.slice(0,i),x.slice(i+1)]}));
 const ts=parts.t;if(!ts||!parts.v1||Math.abs(Date.now()/1000-Number(ts))>300)return false;
 const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
 const sig=hex(new Uint8Array(await crypto.subtle.sign("HMAC",key,enc.encode(ts+"."+raw))));
 return parts.v1.split(" ").some((candidate:string)=>candidate===sig);
}
Deno.serve(async(req)=>{
 if(req.method!=="POST")return new Response("Method not allowed",{status:405});
 const secret=Deno.env.get("STRIPE_WEBHOOK_SECRET"),apiKey=Deno.env.get("STRIPE_SECRET_KEY");
 if(!secret||!apiKey)return new Response("Webhook not configured",{status:503});
 const raw=await req.text(),signature=req.headers.get("stripe-signature")||"";
 if(!await verify(raw,signature,secret))return new Response("Invalid signature",{status:400});
 const event=JSON.parse(raw),url=Deno.env.get("SUPABASE_URL")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,admin=createClient(url,service);
 const {data:inserted,error:insertError}=await admin.from("stripe_webhook_events").upsert({id:event.id,event_type:event.type},{onConflict:"id",ignoreDuplicates:true}).select("id").maybeSingle();
 if(insertError)return new Response("Could not record event",{status:500});
 if(!inserted)return new Response(JSON.stringify({received:true,duplicate:true}),{headers:{"Content-Type":"application/json"}});
 try{
  let sub:any=null,orgId:string|null=null,customerId:string|null=null;
  const obj=event.data.object;
  if(event.type.startsWith("customer.subscription.")){sub=obj;orgId=obj.metadata?.organization_id||null;customerId=typeof obj.customer==="string"?obj.customer:obj.customer?.id||null;}
  else if(event.type==="checkout.session.completed"){
   orgId=obj.metadata?.organization_id||obj.client_reference_id||null;customerId=typeof obj.customer==="string"?obj.customer:obj.customer?.id||null;
   const sid=typeof obj.subscription==="string"?obj.subscription:obj.subscription?.id;
   if(sid){const r=await fetch("https://api.stripe.com/v1/subscriptions/"+sid,{headers:{Authorization:`Bearer ${apiKey}`}});if(r.ok)sub=await r.json();}
  } else if(event.type==="invoice.paid"||event.type==="invoice.payment_failed"){
   const sid=typeof obj.subscription==="string"?obj.subscription:obj.subscription?.id;
   if(sid){const r=await fetch("https://api.stripe.com/v1/subscriptions/"+sid,{headers:{Authorization:`Bearer ${apiKey}`}});if(r.ok){sub=await r.json();orgId=sub.metadata?.organization_id||null;customerId=typeof sub.customer==="string"?sub.customer:sub.customer?.id||null;}}
  }
  if(sub){orgId=orgId||sub.metadata?.organization_id||null;customerId=customerId|| (typeof sub.customer==="string"?sub.customer:sub.customer?.id||null);}
  if(orgId){
   const status=sub?.status||"incomplete";
   const mapped=status==="active"||status==="trialing"?"active":status==="past_due"||status==="unpaid"?"past_due":status==="canceled"?"cancelled":"suspended";
   const plan=mapped==="active"||mapped==="past_due"?"pro":"free";
   const update:any={subscription_plan:plan,subscription_status:mapped};
   if(customerId)update.stripe_customer_id=customerId;
   if(sub?.id)update.stripe_subscription_id=sub.id;
   if(sub?.items?.data?.[0]?.price?.id)update.stripe_price_id=sub.items.data[0].price.id;
   if(sub?.current_period_end)update.subscription_current_period_end=new Date(sub.current_period_end*1000).toISOString();
   update.subscription_cancel_at_period_end=Boolean(sub?.cancel_at_period_end);
   if(event.type==="customer.subscription.deleted") {update.subscription_plan="free";update.subscription_status="cancelled";}
   const {error}=await admin.from("tenant_organizations").update(update).eq("id",orgId);
   if(error)throw error;
  }
  return new Response(JSON.stringify({received:true}),{headers:{"Content-Type":"application/json"}});
 }catch(error){
  await admin.from("stripe_webhook_events").delete().eq("id",event.id);
  return new Response("Webhook processing failed",{status:500});
 }
});
