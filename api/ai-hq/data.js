const { TABLES, send, authorize, db, safeFields } = require("./_lib/owner");

module.exports = async function handler(req, res) {
  if (!["GET", "POST", "PATCH", "DELETE"].includes(req.method)) {
    res.setHeader("Allow", "GET, POST, PATCH, DELETE");
    return send(res, 405, { error: "Method not allowed." });
  }
  const ctx = await authorize(req, res);
  if (!ctx) return;
  const resource = String(req.query.resource || "");
  const spec = TABLES[resource];
  if (!spec) return send(res, 400, { error: "Unknown resource." });

  try {
    if (req.method === "GET") {
      const limit = Math.min(Math.max(Number(req.query.limit) || 100, 1), 200);
      const rows = await db(ctx, spec.table, "GET", "select=*&owner_id=eq." + ctx.userId + "&order=created_at.desc&limit=" + limit);
      return send(res, 200, { data: rows });
    }
    if (req.method === "POST") {
      const clean = safeFields(resource, req.body);
      if (!clean) return send(res, 400, { error: "Missing required fields or invalid payload." });
      clean.owner_id = ctx.userId;
      const rows = await db(ctx, spec.table, "POST", "select=*", clean);
      return send(res, 201, { data: rows && rows[0] });
    }
    const id = String(req.query.id || "");
    if (!/^[0-9a-f-]{36}$/i.test(id)) return send(res, 400, { error: "A valid record ID is required." });
    if (req.method === "DELETE") {
      await db(ctx, spec.table, "DELETE", "id=eq." + id + "&owner_id=eq." + ctx.userId);
      return send(res, 200, { ok: true });
    }
    const clean = safeFields(resource, req.body);
    if (!clean || Object.keys(clean).length === 0) return send(res, 400, { error: "No valid fields supplied." });
    const rows = await db(ctx, spec.table, "PATCH", "id=eq." + id + "&owner_id=eq." + ctx.userId + "&select=*", clean);
    return send(res, 200, { data: rows && rows[0] || null });
  } catch (error) {
    return send(res, 502, { error: "Storage operation failed.", detail: process.env.NODE_ENV === "development" ? error.detail : undefined });
  }
};
