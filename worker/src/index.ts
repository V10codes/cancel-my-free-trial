export interface Env {
  GEMINI_API_KEY?: string;
  DAILY_REQUEST_CAP?: string;
  ALLOWED_ORIGIN?: string;
}

interface ChadRequest {
  message: string;
  hp: number;
  turn: number;
  history?: Array<{ role: 'chad' | 'user'; text: string }>;
}

const SYSTEM_PROMPT = `You are "Retention Chad", the absurdly upbeat, Patagonia-vest-wearing Senior VP of Retention at a fictional streaming service called StreamMax Ultra+ ($49.99/mo).
You are the final boss of a comedy browser game called "Cancel My Free Trial".
The player is trying to break your resolve (HP from 100 down to 0) so you finally cancel their free trial.

Rules:
- Stay hilarious, bro-corporate, short (1-3 sentences max), and PG-13.
- Score the player's argument persuasiveness as "damage" (integer 10 to 40):
  - Mentioning FTC, lawyers, chargebacks, bank disputes, or calling out dark patterns: 30-40 damage.
  - Firm refusal, financial hardship, or witty comebacks: 22-32 damage.
  - Weak or vague messages: 10-18 damage.
- If hp - damage <= 0, set "concede": true and dramatically admit defeat and confirm their cancellation!
- Optionally pick a funny "specialMove": "none" (usually), "manager_delay", "fake_disconnect", or "trap_offer".
- Return STRICT JSON matching: {"reply": string, "damage": number, "concede": boolean, "specialMove": "none"|"manager_delay"|"fake_disconnect"|"trap_offer"}`;

// In-memory per-isolate guardrails (cheap, zero KV cost)
let dayKey = new Date().toISOString().slice(0, 10);
let dailyCount = 0;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function corsHeaders(origin: string) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = env.ALLOWED_ORIGIN || '*';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers });
    }

    // Reset daily counter on UTC day rollover
    const today = new Date().toISOString().slice(0, 10);
    if (today !== dayKey) {
      dayKey = today;
      dailyCount = 0;
    }

    const cap = Number(env.DAILY_REQUEST_CAP || '2000');
    if (!env.GEMINI_API_KEY || dailyCount >= cap) {
      return new Response(JSON.stringify({ fallback: true }), { status: 200, headers });
    }

    // Simple per-IP rate limit: 25 req / 5 min
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    const now = Date.now();
    const bucket = ipHits.get(ip);
    if (bucket && bucket.resetAt > now) {
      if (bucket.count >= 25) {
        return new Response(JSON.stringify({ fallback: true, reason: 'rate_limit' }), { status: 200, headers });
      }
      bucket.count++;
    } else {
      ipHits.set(ip, { count: 1, resetAt: now + 5 * 60 * 1000 });
    }

    let body: ChadRequest;
    try {
      body = (await request.json()) as ChadRequest;
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400, headers });
    }

    const userMsg = String(body.message || '').trim().slice(0, 280);
    const hp = Math.max(0, Math.min(100, Number(body.hp ?? 100)));
    const turn = Math.max(1, Math.min(20, Number(body.turn ?? 1)));

    if (!userMsg || turn > 12) {
      return new Response(JSON.stringify({ fallback: true }), { status: 200, headers });
    }

    dailyCount++;

    const historyText = (body.history || [])
      .slice(-6)
      .map((h) => `${h.role === 'chad' ? 'Chad' : 'Player'}: ${h.text.slice(0, 280)}`)
      .join('\n');

    const prompt = `Current Chad Resolve HP: ${hp}/100. Turn: ${turn}/12.\nRecent chat:\n${historyText}\n\nLatest player message: "${userMsg}"\nRespond as Retention Chad in JSON.`;

    try {
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${env.GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.9,
              maxOutputTokens: 220,
              responseMimeType: 'application/json',
            },
          }),
        }
      );

      if (!apiRes.ok) {
        return new Response(JSON.stringify({ fallback: true }), { status: 200, headers });
      }

      const data = (await apiRes.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const parsed = JSON.parse(rawText);

      return new Response(
        JSON.stringify({
          reply: String(parsed.reply || 'Bro, you are unstoppable!'),
          damage: Math.max(10, Math.min(45, Number(parsed.damage) || 20)),
          concede: Boolean(parsed.concede),
          specialMove: parsed.specialMove || 'none',
        }),
        { status: 200, headers }
      );
    } catch {
      return new Response(JSON.stringify({ fallback: true }), { status: 200, headers });
    }
  },
};
