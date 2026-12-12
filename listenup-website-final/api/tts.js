// Vercel serverless function: text -> MP3 using Google Cloud Text-to-Speech (Chirp 3: HD voices).
// Google voices only. Set GOOGLE_TTS_KEY (an API key for the Cloud Text-to-Speech API) in Vercel.
// Check Google's current docs for voice names, pricing and the API key header before going live.
const LANGS = { US: "en-US", UK: "en-GB", AU: "en-AU", IN: "en-IN" };
// Chirp 3: HD voice names. Override with GV_FEMALE / GV_MALE if you prefer other voices.
const FEMALE = process.env.GV_FEMALE || "Achernar";
const MALE = process.env.GV_MALE || "Achird";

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
  if (req.method === "GET") return res.json({ server: "listenup voices", googleKeySet: !!process.env.GOOGLE_TTS_KEY, accessCodeRequired: !!process.env.ACCESS_CODE });
  if (req.method !== "POST") return res.status(405).end();
  if (process.env.ACCESS_CODE && req.headers["x-access-code"] !== process.env.ACCESS_CODE)
    return res.status(401).json({ error: "bad access code" });
  const { text, speaker, accent, gender } = req.body || {};
  if (!text || text.length > 1500) return res.status(400).json({ error: "bad text" });
  const lang = LANGS[accent] || LANGS.US;
  // Voice type chosen in the app wins; otherwise Alex (A) is male and Sam (B) is female.
  const female = gender === "F" ? true : gender === "M" ? false : speaker === "B";
  const voiceName = `${lang}-Chirp3-HD-${female ? FEMALE : MALE}`;
  const r = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize", {
    method: "POST",
    headers: { "X-Goog-Api-Key": process.env.GOOGLE_TTS_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      input: { text },
      voice: { languageCode: lang, name: voiceName },
      audioConfig: { audioEncoding: "MP3" },
    }),
  });
  if (!r.ok) {
    let detail = "";
    try { detail = (await r.json()).error?.message || ""; } catch (e) {}
    return res.status(502).json({ error: "Google returned " + r.status + (detail ? ": " + detail : "") });
  }
  const j = await r.json();
  res.setHeader("Content-Type", "audio/mpeg");
  res.send(Buffer.from(j.audioContent, "base64"));
}
