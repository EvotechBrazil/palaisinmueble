import { appendPresentation } from "./store.mjs";
import { rateLimit, readJson } from "./guards.mjs";

function reply(status, body, headers = {}) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      ...headers,
    },
  });
}

export async function processPresentation({ method, body, ip, storage }) {
  if (method !== "POST") return reply(405, { error: "Use POST." }, { Allow: "POST" });
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return reply(429, { error: "Muitas tentativas." }, { "Retry-After": String(limit.retryAfter) });
  }
  try {
    const parsed = await readJson(body ?? []);
    if (!parsed.ok) return reply(parsed.status, { error: parsed.error });
    return reply(201, await appendPresentation(parsed.value, storage));
  } catch {
    return reply(500, { error: "Não foi possível registrar agora." });
  }
}

export async function handlePresentation(req, res) {
  const result = await processPresentation({ method: req.method, body: req, storage: "local", ip: req.socket.remoteAddress || "local" });
  res.writeHead(result.status, Object.fromEntries(result.headers));
  res.end(await result.text());
}
