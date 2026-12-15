import { DurableObject } from 'cloudflare:workers';
import { processChatRequest } from './chat-service.mjs';

const MAX_BODY_BYTES = 32768;
const DAY_MS = 86400000;
const MINUTE_MS = 60000;
const DAILY_CALLS = 50;
const DAILY_CALLS_PER_VISITOR = 20;
const MINUTE_CALLS_PER_VISITOR = 8;

export class ChatQuota extends DurableObject {
  async fetch(request) {
    const storage = this.ctx.storage.kv;
    if (new URL(request.url).pathname === '/pause') {
      const pause = await request.json();
      if (pause.until > (storage.get('geminiPause')?.until || 0)) storage.put('geminiPause', pause);
      return new Response(null, { status: 204 });
    }

    const visitor = await request.text();
    const now = Date.now();
    const pause = storage.get('geminiPause');
    if (pause?.until > now) {
      return Response.json({ allowed: false, code: pause.code, retryAfter: (pause.until - now) / 1000 });
    }
    const day = Math.floor(now / DAY_MS);
    const minute = Math.floor(now / MINUTE_MS);
    const cached = storage.get('usage');
    const usage = cached?.day === day ? cached : { day, total: 0, visitors: {} };
    const count = usage.visitors[visitor] || { total: 0, minute, requests: 0 };

    if (usage.total >= DAILY_CALLS || count.total >= DAILY_CALLS_PER_VISITOR) {
      return Response.json({
        allowed: false,
        code: usage.total >= DAILY_CALLS ? 'WORKER_SITE_DAILY_LIMIT' : 'WORKER_VISITOR_DAILY_LIMIT',
        retryAfter: ((day + 1) * DAY_MS - now) / 1000,
      });
    }
    if (count.minute !== minute) {
      count.minute = minute;
      count.requests = 0;
    }
    if (count.requests >= MINUTE_CALLS_PER_VISITOR) {
      return Response.json({ allowed: false, code: 'WORKER_VISITOR_MINUTE_LIMIT', retryAfter: ((minute + 1) * MINUTE_MS - now) / 1000 });
    }

    count.requests += 1;
    count.total += 1;
    usage.visitors[visitor] = count;
    usage.total += 1;
    // Synchronous storage in a single named object keeps the check and write together.
    storage.put('usage', usage);
    return Response.json({ allowed: true });
  }
}

async function reserveGeminiCall(quota, ip) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
  const visitor = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  const result = await quota.fetch('https://quota.internal/reserve', {
    method: 'POST',
    body: visitor,
  });
  if (!result.ok) throw new Error('Chat quota check failed');
  return result.json();
}

async function readBody(request) {
  if (!request.body) return { status: 400 };
  if (Number(request.headers.get('Content-Length')) > MAX_BODY_BYTES) return { status: 413 };

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let text = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return { body: JSON.parse(text + decoder.decode()) };
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return { status: 413 };
      }
      text += decoder.decode(value, { stream: true });
    }
  } catch {
    return { status: 400 };
  } finally {
    reader.releaseLock();
  }
}

export default {
  async fetch(request, env) {
    const headers = new Headers({
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    });
    const json = (payload, status) => Response.json(payload, { status, headers });
    if (new URL(request.url).pathname !== '/api/chat') return json({ error: 'NOT_FOUND' }, 404);

    const origin = request.headers.get('Origin');
    if (!origin || origin !== env.ALLOWED_ORIGIN) return json({ error: 'ORIGIN_NOT_ALLOWED' }, 403);
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
    headers.set('Access-Control-Allow-Headers', 'Content-Type');
    headers.set('Access-Control-Expose-Headers', 'Retry-After');
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return json({ error: 'METHOD_NOT_ALLOWED' }, 405);
    if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return json({ error: 'JSON_REQUIRED' }, 415);
    }

    const input = await readBody(request);
    if (input.status) return json({ error: input.status === 413 ? 'PAYLOAD_TOO_LARGE' : 'INVALID_JSON' }, input.status);
    const { body } = input;
    if (typeof body?.message !== 'string' || (body.history !== undefined && (
      !Array.isArray(body.history) || body.history.length > 12 || body.history.length % 2 !== 0 ||
      body.history.some((turn, index) => typeof turn?.text !== 'string' ||
        turn.role !== (index % 2 === 0 ? 'user' : 'assistant'))
    ))) {
      return json({ error: 'INVALID_CHAT_PAYLOAD' }, 400);
    }
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const quota = env.CHAT_QUOTA.getByName('portfolio-chat');
    const result = await processChatRequest({
      body,
      ip,
      env,
      reserve: () => reserveGeminiCall(quota, ip),
      saveGeminiPause: async (pause) => {
        const response = await quota.fetch('https://quota.internal/pause', {
          method: 'POST',
          body: JSON.stringify(pause),
        });
        if (!response.ok) throw new Error('Could not save Gemini cooldown');
      },
    });
    for (const [key, value] of Object.entries(result.headers || {})) headers.set(key, value);
    if (result.status === 204) return new Response(null, { status: 204, headers });
    return json(result.payload, result.status);
  },
};
