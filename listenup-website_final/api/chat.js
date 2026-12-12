// Vercel serverless function: powers ListenBot, quizzes, podcast scripts and other AI features via the Claude API.
function cors(req, res) {
  res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-access-code");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") { res.status(204).end(); return true; }
  return false;
}

export const config = { maxDuration: 60 };

export default async function handler(req, res) {
  if (cors(req, res)) return;
  // Opening /api/chat in a browser shows whether the server is set up (no secrets are shown).
  if (req.method === "GET") return res.json({ server: "listenup chat", anthropicKeySet: !!process.env.ANTHROPIC_API_KEY, accessCodeRequired: !!process.env.ACCESS_CODE });
  if (req.method !== "POST") return res.status(405).end();
  if (process.env.ACCESS_CODE && req.headers["x-access-code"] !== process.env.ACCESS_CODE)
    return res.status(401).json({ error: "bad access code" });
  const { messages } = req.body || {};
  if (!Array.isArray(messages)) return res.status(400).json({ error: "bad request" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(500).json({ error: "ANTHROPIC_API_KEY is not set in Vercel (Settings > Environment Variables), or the project was not redeployed after adding it." });
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 3000, messages }),
  });
  if (!r.ok) {
    let detail = "";
    try { detail = (await r.json()).error?.message || ""; } catch (e) {}
    return res.status(502).json({ error: "Anthropic returned " + r.status + (detail ? ": " + detail : "") });
  }
  const j = await r.json();
  res.json({ text: (j.content || []).filter((b) => b.type === "text").map((b) => b.text).join("") });
}
