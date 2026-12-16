import { createClient } from "npm:@supabase/supabase-js@2.57.0";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const INTAKE_ENABLED = true; // Public intake enabled for launch.
const COMPANY_NOTICE_VERSION = "2026-12-08-company-v2";
const REQUEST_NOTICE_VERSION = "2026-12-12-request-v3";
const LEGACY_REQUEST_NOTICE_VERSION = "2026-12-09-request-v2";
const ALLOWED_ORIGINS = new Set(["https://natverket-app.vercel.app"]);
const corsHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, authorization, x-client-info, apikey",
  "Vary": "Origin",
};
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}$/;

function json(body: unknown, status: number, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Access-Control-Allow-Origin": origin,
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function value(payload: Record<string, unknown>, key: string, max: number): string {
  const raw = payload[key];
  return typeof raw === "string" ? raw.trim().slice(0, max) : "";
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function hasConsent(value: unknown): boolean {
  return value === true || value === "on" || value === "true";
}

async function hashIp(ip: string, secret: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(signature)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const categoryIds: Record<string, string> = {
  "Hemservice & hantverk": "335c3e4a-1edf-4aa7-bb78-f4f88494d941",
  "Flytt & bärhjälp": "308bf341-eac2-4192-ac9d-eab122e18a5b",
  "Hund- & kattpassning": "d7e47004-29a7-477d-914a-faff53a50228",
  "IT & teknisk hjälp": "244753e9-aee5-4fb5-aed0-d50d4e7d666b",
  "Personal & bemanning": "f15b796d-00c2-4434-816a-37edae4285b6",
  "Bartender, servering & restaurang": "85892111-7fce-4baa-9909-0e91690dc6d3",
  "Event & underhållning": "dbd2493d-cc68-47cc-a5c4-9ff1678b3ff1",
  "Skärm & display – uthyrning och köp": "8f5e40cd-c1ce-4658-8d88-0eb6283c852a",
  "Entrévärdar & publikvärdar": "a551f7a3-7989-43fa-b5ea-7eef4ee6dfe4",
  "Transport & leverans": "356eddd4-644e-4c40-a198-5e09bd6431e2",
  "Kurser & utbildning": "5f41c0e0-6529-4ab9-b82c-453dc66b02ed",
  "Starta & utveckla företag": "a9690da2-2abb-48a6-b09b-baa43821cecc",
  "Annat / vet inte ännu": "4b0f4823-b3f0-4473-b916-4bb984ca5c33",
};

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (!ALLOWED_ORIGINS.has(origin)) return new Response("Origin not allowed", { status: 403 });

  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: { ...corsHeaders, "Access-Control-Allow-Origin": origin },
    });
  }
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405, origin);
  if (!INTAKE_ENABLED) return json({ error: "Formulären är inte öppna ännu." }, 503, origin);

  const length = Number(req.headers.get("content-length") ?? "0");
  if (length > 8000) return json({ error: "Förfrågan är för stor." }, 413, origin);

  try {
    const raw = await req.text();
    if (raw.length > 8000) return json({ error: "Förfrågan är för stor." }, 413, origin);
    const payload = JSON.parse(raw) as Record<string, unknown>;
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return json({ error: "Ogiltig förfrågan." }, 400, origin);
    }

    // Silently discard automated submissions caught by the honeypot.
    if (value(payload, "website", 300) !== "") return json({ ok: true }, 200, origin);

    const kind = value(payload, "kind", 20);
    const ip = req.headers.get("cf-connecting-ip")
      ?? req.headers.get("x-real-ip")
      ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      ?? "unknown";
    const ipHash = await hashIp(ip, SERVICE_KEY);
    const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // Five submissions per IP hash per 15 minutes; old rate-limit rows are purged.
    const cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
    const cleanupCutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const cleanup = await supabase.from("public_intake_rate_limits").delete().lt("created_at", cleanupCutoff);
    if (cleanup.error) throw cleanup.error;
    const { count, error: countError } = await supabase
      .from("public_intake_rate_limits")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", cutoff);
    if (countError) throw countError;
    if ((count ?? 0) >= 5) return json({ error: "För många försök. Vänta en stund och försök igen." }, 429, origin);
    const { error: rateError } = await supabase.from("public_intake_rate_limits").insert({ ip_hash: ipHash });
    if (rateError) throw rateError;

    if (kind === "person") {
      const firstName = value(payload, "first_name", 80);
      const lastName = value(payload, "last_name", 100);
      const email = value(payload, "email", 254).toLowerCase();
      const phone = value(payload, "phone", 40);
      const city = value(payload, "city", 100);
      const category = value(payload, "interest_category", 120);
      const workType = value(payload, "work_type", 80);
      const availability = value(payload, "availability", 80);
      const experience = value(payload, "experience", 2500);
      const noticeVersion = value(payload, "privacy_notice_version", 100);
      const consent = hasConsent(payload.consent_given);
      if (firstName.length < 1 || !emailPattern.test(email)
        || (lastName && lastName.length < 1)
        || (phone && phone.length < 5)
        || (city && city.length < 2)
        || !["2026-12-14-person-v1"].includes(noticeVersion)
        || !consent) {
        return json({ error: "Kontrollera förnamn och e-postadress samt godkänn integritetsinformationen." }, 400, origin);
      }
      const { data: application, error: applicationError } = await supabase
        .from("person_applications")
        .insert({
          first_name: firstName,
          last_name: lastName || null,
          email,
          phone: phone || null,
          city: city || null,
          interest_category: category || null,
          work_type: workType || null,
          availability: availability || null,
          experience: experience || null,
          status: "pending",
          privacy_notice_version: noticeVersion,
        })
        .select("id")
        .single();
      if (applicationError) throw applicationError;
      const { error: privacyError } = await supabase.from("privacy_records").insert({
        subject_type: "person",
        subject_id: application.id,
        purpose: "Administrera personens intresseanmälan, bedöma relevanta arbets- och uppdragsmöjligheter och kontakta personen om ansökan.",
        legal_basis: "consent",
        notice_version: noticeVersion,
        consent_given: true,
        source: "public_website",
        notes: "Personlig intresseanmälan till NÄTVERKET.",
      });
      if (privacyError) throw privacyError;
      const { data: admins, error: adminsError } = await supabase.from("profiles").select("id").eq("role", "admin");
      if (adminsError) throw adminsError;
      if (admins && admins.length > 0) {
        const notifications = admins.map((profile) => ({
          recipient_id: profile.id,
          notification_type: "person_application",
          title: "Ny personansökan",
          message: "En person har skickat in en intresseanmälan.",
          entity_type: "person_application",
          entity_id: application.id,
        }));
        const { error: notificationError } = await supabase.from("admin_notifications").insert(notifications);
        if (notificationError) throw notificationError;
      }
      return json({ ok: true, kind: "person", reference: application.id }, 200, origin);
    }

    if (kind === "company") {
      const companyPayload = {
        company_name: value(payload, "company_name", 180),
        organization_number: value(payload, "organization_number", 24),
        industry: value(payload, "industry", 120),
        company_website: value(payload, "company_website", 300),
        contact_name: value(payload, "contact_name", 160),
        email: value(payload, "email", 254).toLowerCase(),
        phone: value(payload, "phone", 40),
        city: value(payload, "city", 100),
        services: value(payload, "services", 2000),
        interest_type: value(payload, "interest_type", 10),
        instagram: value(payload, "instagram", 80),
        legal_basis: "consent",
        privacy_notice_version: COMPANY_NOTICE_VERSION,
        consent_given: hasConsent(payload.consent_given),
      };
      if (!companyPayload.company_name || !companyPayload.contact_name
        || !emailPattern.test(companyPayload.email)
        || !["buy", "sell", "both"].includes(companyPayload.interest_type)
        || !companyPayload.consent_given) {
        return json({ error: "Kontrollera företagsnamn, kontaktperson, e-postadress och intresse." }, 400, origin);
      }
      const { data, error } = await supabase.rpc("submit_company_application", { p_payload: companyPayload });
      if (error) throw error;
      return json({ ok: true, kind: "company", reference: data }, 200, origin);
    }

    if (kind === "request") {
      const name = value(payload, "name", 160);
      const email = value(payload, "email", 254).toLowerCase();
      const city = value(payload, "city", 100);
      const title = value(payload, "title", 160);
      const customerType = value(payload, "customer_type", 20);
      const category = value(payload, "service_category", 100);
      const description = value(payload, "description", 3000);
      const phone = value(payload, "phone", 40);
      const desiredStartDate = value(payload, "desired_start_date", 10);
      const rawBudget = value(payload, "budget", 20);
      const consent = hasConsent(payload.consent_given);
      const noticeVersion = value(payload, "privacy_notice_version", 80);
      if (name.length < 2 || !emailPattern.test(email) || city.length < 2
        || title.length < 3 || !["private", "business"].includes(customerType)
        || (phone && phone.length < 5)
        || (desiredStartDate && (!isValidIsoDate(desiredStartDate) || desiredStartDate < new Date().toISOString().slice(0, 10)))
        || (rawBudget && (!/^\d{1,8}(?:\.\d{1,2})?$/.test(rawBudget) || Number(rawBudget) > 99999999))
        || ![REQUEST_NOTICE_VERSION, LEGACY_REQUEST_NOTICE_VERSION].includes(noticeVersion)
        || !consent) {
        return json({ error: "Kontrollera namn, e-post, ort, rubrik och att du godkänt integritetsinformationen." }, 400, origin);
      }
      const requestPayload = {
        name, email, phone, city, title, description, desired_start_date: desiredStartDate || null,
        customer_type: customerType,
        category_id: categoryIds[category] ?? null,
        budget: rawBudget,
        privacy_notice_version: noticeVersion,
        consent_given: true,
      };
      const { data, error } = await supabase.rpc("submit_public_request", { p_payload: requestPayload });
      if (error) throw error;
      return json({ ok: true, kind: "request", reference: data }, 200, origin);
    }

    return json({ error: "Okänd typ av intresseanmälan." }, 400, origin);
  } catch (_error) {
    return json({ error: "Vi kunde inte ta emot uppgifterna just nu. Försök igen senare." }, 500, origin);
  }
});
