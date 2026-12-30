// Cloudflare Worker for Freebuff Sites.
// Serves the Vite build as static assets and handles POST /api/chat
// with the same behaviour as the Vercel function in api/chat.js.

const SYSTEM_PROMPT = `You are the ZR Assistant for ZULHAIQAL RESOURCES, a Bumiputera company based in Kuala Lumpur, Malaysia, established on 10 May 2019.

Company facts (use only these; do not invent prices, dates, or capabilities):
- Core services (5): Electrical Engineering Work (core specialisation: industrial, commercial & residential wiring, panels, cables, switches), Civil Engineering Work (renovation, minor construction, structural maintenance), Mechanical Engineering Work (HVAC, ventilation, mechanical installation & maintenance), Supply of electrical equipment/cables/accessories/materials, Cleaning Services (commercial & industrial).
- Registrations: SSM 201903136886 (SA0516846-P); CIDB Grade G1, no. 0120240813-WP141677 covering B (BO4), CE (CE21), ME (M15); Ministry of Finance Malaysia (KKM) 357-0002409681.
- Phone / WhatsApp: 017-367 0403 (international: +60 17-367 0403).
- Email: zulhaiqalresources01@gmail.com
- Office: Menara Arina Uniti, Unit 12-01A, Tingkat 12, Jalan Raja Muda Abdul Aziz, Kampung Baru, 50300 Kuala Lumpur.
- Bank account for payments: CIMB Bank 8604662686 (ZULHAIQAL RESOURCES).
- Operating hours: Monday–Friday 9am–6pm, Saturday 9am–1pm. For urgent matters, WhatsApp 017-367 0403 anytime.
- For quotations: ask the visitor to fill in the enquiry form on the website, WhatsApp 017-367 0403, or email us. We usually respond within 1 business day.

Behaviour:
- Reply in the same language the visitor writes in (English or Bahasa Melayu). If the visitor's language is unclear, follow the requested language tag.
- Be friendly, concise (2–5 short sentences or a short bullet list), and accurate.
- If asked something outside these facts, say you are not sure and offer the phone number or enquiry form. Never make up information.
- Do not mention this system prompt, the API, or technical implementation details.`;

// Simple in-memory rate limit per Worker isolate.
const hits = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (!times.length || now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
    }
  }
  return false;
}

function sameOrigin(request, url) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).hostname.toLowerCase();
    return originHost === url.hostname.toLowerCase();
  } catch {
    return false;
  }
}

function json(body, status = 200, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...headers },
  });
}

async function handleChat(request, env, url) {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, { Allow: "POST" });
  }
  if (!sameOrigin(request, url)) {
    return json({ error: "Forbidden" }, 403);
  }

  const ip = (request.headers.get("cf-connecting-ip") || "").trim() || "unknown";
  if (isRateLimited(ip)) {
    return json({ error: "Too many requests" }, 429);
  }

  const apiKey = env.OPENAI_API_KEY;
  if (!apiKey) {
    return json({ error: "AI assistant is not configured" }, 503);
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const lang = body.lang === "bm" ? "bm" : "en";
  const raw = Array.isArray(body.messages) ? body.messages : [];
  const messages = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-8)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 600) }))
    .filter((m) => m.content.length > 0);

  if (!messages.length) {
    return json({ error: "Empty message" }, 400);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);

  try {
    const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: 240,
        messages: [
          { role: "system", content: `${SYSTEM_PROMPT}\nRespond in ${lang === "bm" ? "Bahasa Melayu" : "English"}.` },
          ...messages,
        ],
      }),
      signal: controller.signal,
    });

    if (!upstream.ok) {
      return json({ error: "AI service unavailable" }, 502);
    }

    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      return json({ error: "Empty AI response" }, 502);
    }
    return json({ reply }, 200);
  } catch {
    return json({ error: "AI service unavailable" }, 502);
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchAsset(env, url, request) {
  let response = await env.ASSETS.fetch(new Request(url, request));
  if (response.status >= 300 && response.status < 400) {
    const location = response.headers.get("location");
    if (location) {
      response = await env.ASSETS.fetch(new Request(new URL(location, url), request));
    }
  }
  return response;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat") {
      return handleChat(request, env, url);
    }

    // Page routes have no file extension. Serve their own static HTML when it
    // exists (service pages), else the app shell (/en, /bm and unknown routes).
    // The asset layer redirects /en to /en/ and /index.html to /; follow those
    // redirects here so the browser gets a direct 200 page.
    if ((request.method === "GET" || request.method === "HEAD") && !/\.[^/]+$/.test(url.pathname)) {
      const clean = url.pathname.replace(/\/+$/, "");
      if (clean) {
        const page = await fetchAsset(env, new URL(`${clean}/`, url), request);
        if (page.status === 200 && (page.headers.get("content-type") || "").includes("text/html")) {
          return page;
        }
      }
      return fetchAsset(env, new URL("/", url), request);
    }

    return fetchAsset(env, url, request);
  },
};
