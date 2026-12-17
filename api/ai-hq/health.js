const { send } = require("./_lib/owner");

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed." });
  }
  const configured = Boolean(
    process.env.SUPABASE_URL &&
    process.env.SUPABASE_ANON_KEY &&
    process.env.SUPABASE_SERVICE_ROLE_KEY &&
    process.env.AI_HQ_OWNER_USER_ID
  );
  return send(res, 200, {
    service: "ai-hq-api",
    status: configured ? "configured-awaiting-auth-test" : "not-configured",
    storage: configured ? "environment-present" : "not-connected",
    aiRuntime: "not-configured",
    note: "This endpoint reveals configuration presence only; it does not expose secrets or user data."
  });
};
