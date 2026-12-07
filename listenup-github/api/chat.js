// Vercel serverless function: powers ListenBot and podcast scripts via the Claude API
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  if (process.env.ACCESS_CODE && req.headers["x-access-code"] !== process.env.ACCESS_CODE)
    return res.status(401).json({ error: "bad access code" });
  const { messages } = req.body || {};
  if (!Array.isArray(messages)) return res.status(400).json({ error: "bad request" });
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": process.env.ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
    },
    body: JSON.stringify({ model: "claude-sonnet-5-5", max_tokens: 3000, messages }),
  });
  if (!r.ok) return res.status(502).json({ error: "chat failed" });
  const j = await r.json();
  res.json({ text: (j.content || []).filter((b) => b.type === "text").map((b) => b.text).join("") });
}
