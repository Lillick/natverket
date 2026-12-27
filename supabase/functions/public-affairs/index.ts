import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const ALLOWED_ORIGINS = new Set(["https://natverket-app.vercel.app"]);
const corsHeaders = {
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, apikey, x-client-info",
  "Vary": "Origin",
};

function json(body: unknown, status: number, origin: string, cache = "no-store") {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Access-Control-Allow-Origin": origin,
      "Content-Type": "application/json",
      "Cache-Control": cache,
    },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const previewOrigin = /^https:\/\/natverket-app-[a-z0-9-]+\.vercel\.app$/.test(origin);
  if (!ALLOWED_ORIGINS.has(origin) && !previewOrigin) {
    return new Response("Origin not allowed", { status: 403 });
  }
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...corsHeaders, "Access-Control-Allow-Origin": origin },
    });
  }
  if (req.method !== "GET") return json({ error: "Method not allowed" }, 405, origin);

  try {
    const url = new URL(req.url);
    const query = (url.searchParams.get("q") ?? "").trim().slice(0, 80).replace(/[%_]/g, "");
    const category = (url.searchParams.get("category") ?? "").trim().slice(0, 100);
    const region = (url.searchParams.get("region") ?? "").trim().slice(0, 100);
    const requestedLimit = Number(url.searchParams.get("limit") ?? "30");
    const limit = Number.isFinite(requestedLimit) ? Math.min(50, Math.max(1, Math.floor(requestedLimit))) : 30;

    const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    let request = supabase
      .from("business_opportunities")
      .select("id,source_kind,title,buyer_name,category,description,region,deadline,estimated_value_sek,source_name,source_url,verified_at")
      .eq("publication_status", "published")
      .or(`deadline.is.null,deadline.gte.${new Date().toISOString().slice(0, 10)}`)
      .order("deadline", { ascending: true, nullsFirst: false })
      .limit(limit);

    if (query) request = request.ilike("title", `%${query}%`);
    if (category) request = request.eq("category", category);
    if (region) request = request.ilike("region", `%${region}%`);

    const { data, error } = await request;
    if (error) throw error;
    return json({ opportunities: data ?? [], count: data?.length ?? 0 }, 200, origin, "public, max-age=60, s-maxage=60");
  } catch {
    return json({ error: "Kunde inte hämta affärsmöjligheter just nu." }, 500, origin);
  }
});
