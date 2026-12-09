import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
const allowedOrigins=new Set(["https://natverket-app.vercel.app","https://natverket-git-improve-marketplace-pro-flow-naetverket.vercel.app"]);
const cors=(origin:string|null)=>({"Access-Control-Allow-Origin":origin&&allowedOrigins.has(origin)?origin:"https://natverket-app.vercel.app","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Vary":"Origin"});
const json=(body:unknown,status=200,origin:string|null=null)=>new Response(JSON.stringify(body),{status,headers:{...cors(origin),"Content-Type":"application/json"}});
Deno.serve(async(req)=>{
 const origin=req.headers.get("origin");if(req.method==="OPTIONS")return new Response("ok",{headers:cors(origin)});if(req.method!=="POST")return json({error:"Method not allowed"},405,origin);
 const secret=Deno.env.get("STRIPE_SECRET_KEY");if(!secret)return json({error:"Stripe saknar API-nyckel"},503,origin);
 const auth=req.headers.get("Authorization");if(!auth?.startsWith("Bearer "))return json({error:"Unauthorized"},401,origin);
 const url=Deno.env.get("SUPABASE_URL")!,anon=Deno.env.get("SUPABASE_ANON_KEY")!,service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
 const client=createClient(url,anon,{global:{headers:{Authorization:auth}}});const {data:{user}}=await client.auth.getUser();if(!user)return json({error:"Unauthorized"},401,origin);
 let body:any;try{body=await req.json()}catch{return json({error:"Ogiltig begäran"},400,origin)}
 const admin=createClient(url,service);const {data:m}=await admin.from("organization_memberships").select("member_role,tenant_organizations(stripe_customer_id)").eq("organization_id",body.organization_id).eq("user_id",user.id).eq("status","active").maybeSingle();
 if(!m||!["owner","admin"].includes(m.member_role))return json({error:"Behörighet saknas"},403,origin);
 const customer=(m.tenant_organizations as any)?.stripe_customer_id;if(!customer)return json({error:"Inget Stripe-kundkonto är kopplat ännu"},404,origin);
 const form=new URLSearchParams({customer,return_url:"https://natverket-app.vercel.app/foretag.html"});
 const response=await fetch("https://api.stripe.com/v1/billing_portal/sessions",{method:"POST",headers:{Authorization:`Bearer ${secret}`,"Content-Type":"application/x-www-form-urlencoded"},body:form});
 const result=await response.json();if(!response.ok||!result.url)return json({error:"Kunde inte öppna abonnemangshanteringen"},502,origin);
 return json({url:result.url},200,origin);
});
