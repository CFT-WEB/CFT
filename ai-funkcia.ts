// Supabase Edge Function "ai". Kluc patri do Secrets ako GEMINI_API_KEY, nikdy do kodu webu.
const cors = {
  "Access-Control-Allow-Origin": "https://cft-web.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { messages = [], site = "" } = await req.json();
    const contents = messages.slice(-10).map((m: { role: string; text: string }) => ({
      role: m.role === "model" ? "model" : "user",
      parts: [{ text: String(m.text).slice(0, 2000) }],
    }));
    if (!contents.length) return json({ error: "empty" }, 400);
    const system = "Si priateľský AI asistent na webe Častkovského florbalového turnaja CFT. Odpovedáš na akékoľvek slušné otázky, stručne a po slovensky (alebo jazykom otázky). Ak sa pýtajú na turnaj a údaj nepoznáš, povedz to. Údaje z webu:\n" + String(site).slice(0, 6000);
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": Deno.env.get("GEMINI_API_KEY") ?? "" },
      body: JSON.stringify({ system_instruction: { parts: [{ text: system }] }, contents, generationConfig: { maxOutputTokens: 1024 } }),
    });
    const d = await r.json();
    if (!r.ok) { console.error(d); return json({ error: "ai" }, r.status === 429 ? 429 : 502); }
    const text = (d.candidates?.[0]?.content?.parts ?? []).map((p: { text?: string }) => p.text ?? "").join("");
    return json({ text: text || "Na toto neviem odpovedať." });
  } catch (e) {
    console.error(e);
    return json({ error: "server" }, 500);
  }
});
