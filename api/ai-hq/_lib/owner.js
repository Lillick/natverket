const TABLES = {
  tasks: { table: "ai_hq_tasks", fields: ["title","description","department","status","priority","due_at"], required: ["title"] },
  leads: { table: "ai_hq_leads", fields: ["company_name","website","source_url","evidence","stage","next_action","next_action_at"], required: ["company_name"] },
  approvals: { table: "ai_hq_approvals", fields: ["action_type","title","payload","status","decided_at"], required: ["action_type","title"] },
  finance: { table: "ai_hq_finance_entries", fields: ["entry_type","description","amount_ore","currency","occurred_on","status"], required: ["entry_type","description","amount_ore"] }
};

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function config() {
  const url = process.env.SUPABASE_URL;
  const anon = process.env.SUPABASE_ANON_KEY;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const owner = process.env.AI_HQ_OWNER_USER_ID;
  if (!url || !anon || !service || !owner) return null;
  return { url: url.replace(/\/$/, ""), anon, service, owner };
}

async function authorize(req, res) {
  const cfg = config();
  if (!cfg) {
    send(res, 503, { error: "AI HQ backend is not configured. No data has been changed." });
    return null;
  }
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) {
    send(res, 401, { error: "Sign-in required." });
    return null;
  }
  let response;
  try {
    response = await fetch(cfg.url + "/auth/v1/user", {
      headers: { apikey: cfg.anon, Authorization: "Bearer " + token }
    });
  } catch {
    send(res, 502, { error: "Authentication service unavailable." });
    return null;
  }
  if (!response.ok) {
    send(res, 401, { error: "Session invalid or expired." });
    return null;
  }
  const user = await response.json();
  if (!user || user.id !== cfg.owner) {
    send(res, 403, { error: "Owner access only." });
    return null;
  }
  return { ...cfg, userId: user.id };
}

async function db(ctx, table, method, query, body) {
  const url = ctx.url + "/rest/v1/" + table + (query ? "?" + query : "");
  const response = await fetch(url, {
    method,
    headers: {
      apikey: ctx.service,
      Authorization: "Bearer " + ctx.service,
      "Content-Type": "application/json",
      Prefer: method === "POST" ? "return=representation" : "return=representation"
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const raw = await response.text();
  let data = null;
  try { data = raw ? JSON.parse(raw) : null; } catch { data = { message: raw.slice(0, 500) }; }
  if (!response.ok) {
    const error = new Error("Database request failed");
    error.status = response.status;
    error.detail = data;
    throw error;
  }
  return data;
}

function safeFields(resource, input) {
  const spec = TABLES[resource];
  if (!spec || !input || typeof input !== "object" || Array.isArray(input)) return null;
  const output = {};
  for (const key of spec.fields) if (Object.prototype.hasOwnProperty.call(input, key)) output[key] = input[key];
  if (spec.required.some(key => output[key] === undefined || output[key] === null || output[key] === "")) return null;
  return output;
}

module.exports = { TABLES, send, authorize, db, safeFields };
