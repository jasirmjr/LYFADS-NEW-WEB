/**
 * LYF ADS CMS Worker
 *
 * One small Cloudflare Worker that sits between the website and an R2 bucket.
 * No database: site content is stored as JSON files in R2 next to the media.
 *
 *   GET    /content/:key        public   read site content (works, portfolio)
 *   PUT    /content/:key        admin    replace site content (keeps a backup copy)
 *   GET    /media/*             public   serve an uploaded image/video (supports Range for video)
 *   POST   /upload?folder=x     admin    upload one file (raw body), returns its public URL
 *   POST   /auth/login          public   { password } -> { token, expiresAt }
 *   POST   /lead                public   email a website enquiry to the owner
 *
 * Bindings / secrets (see wrangler.toml and worker/README.md):
 *   BUCKET            R2 bucket binding
 *   ADMIN_PASSWORD    secret: the admin panel password
 *   SESSION_SECRET    secret: long random string used to sign admin tokens
 *   RESEND_API_KEY    secret: Resend API key, used to email leads
 *   LEAD_TO_EMAIL     var: where lead emails go
 *   LEAD_FROM_EMAIL   var: sender address (must be allowed by Resend)
 *   ALLOWED_ORIGINS   var: comma-separated site origins allowed to call the API
 *   PUBLIC_MEDIA_BASE var (optional): public base URL for media, e.g. an R2 custom domain
 */

const CONTENT_KEYS = new Set(['works', 'portfolio']);
const MAX_CONTENT_BYTES = 2 * 1024 * 1024; // 2 MB of JSON is plenty
const MAX_UPLOAD_BYTES = 95 * 1024 * 1024; // Workers free plan caps request bodies at 100 MB
const TOKEN_TTL_SECONDS = 12 * 60 * 60; // admin stays signed in for 12 hours
// SVG is deliberately not allowed: SVG files can contain scripts.
const ALLOWED_UPLOAD_TYPES = /^(image\/(jpeg|png|webp|gif|avif)|video\/(mp4|webm|quicktime))$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = corsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }

    try {
      const res = await route(request, env, url);
      for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
      return res;
    } catch (err) {
      const status = err instanceof HttpError ? err.status : 500;
      if (status === 500) console.error(err);
      return json({ error: status === 500 ? 'Server error' : err.message }, status, cors);
    }
  },
};

async function route(request, env, url) {
  const { pathname } = url;
  const method = request.method;

  if (pathname === '/auth/login' && method === 'POST') return login(request, env);
  if (pathname === '/lead' && method === 'POST') return sendLead(request, env);
  if (pathname === '/upload' && method === 'POST') {
    await requireAdmin(request, env);
    return upload(request, env, url);
  }

  const contentMatch = pathname.match(/^\/content\/([a-z0-9-]+)$/);
  if (contentMatch) {
    const key = contentMatch[1];
    if (!CONTENT_KEYS.has(key)) throw new HttpError(404, 'Unknown content');
    if (method === 'GET') return getContent(env, key);
    if (method === 'PUT') {
      await requireAdmin(request, env);
      return putContent(request, env, key);
    }
  }

  if (pathname.startsWith('/media/') && (method === 'GET' || method === 'HEAD')) {
    return getMedia(request, env, decodeURIComponent(pathname.slice(1)));
  }

  if (pathname === '/' && method === 'GET') return json({ ok: true, service: 'lyfads-cms' });
  throw new HttpError(404, 'Not found');
}

/* ------------------------------------------------------------------ */
/* Content (JSON documents stored in R2)                               */
/* ------------------------------------------------------------------ */

async function getContent(env, key) {
  const obj = await env.BUCKET.get(`content/${key}.json`);
  if (!obj) return json({ error: 'Not published yet' }, 404);
  return new Response(obj.body, {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Short cache so admin changes show up on the site within a minute.
      'cache-control': 'public, max-age=30',
      etag: obj.httpEtag,
    },
  });
}

async function putContent(request, env, key) {
  const text = await request.text();
  if (text.length > MAX_CONTENT_BYTES) throw new HttpError(413, 'Content too large');
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new HttpError(400, 'Body must be valid JSON');
  }
  if (typeof data !== 'object' || data === null) throw new HttpError(400, 'Body must be a JSON object or array');

  const body = JSON.stringify(data);
  const meta = { httpMetadata: { contentType: 'application/json; charset=utf-8' } };
  // Keep a timestamped backup of every save so a bad edit can be recovered from R2.
  await env.BUCKET.put(`content/history/${key}-${new Date().toISOString().replace(/[:.]/g, '-')}.json`, body, meta);
  await env.BUCKET.put(`content/${key}.json`, body, meta);
  return json({ ok: true, savedAt: new Date().toISOString() });
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

async function upload(request, env, url) {
  const contentType = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  if (!ALLOWED_UPLOAD_TYPES.test(contentType)) {
    throw new HttpError(415, 'Only images (jpg, png, webp, gif, avif) and videos (mp4, webm, mov) can be uploaded');
  }
  const size = Number(request.headers.get('content-length') || 0);
  if (size > MAX_UPLOAD_BYTES) throw new HttpError(413, 'File is larger than 95 MB');
  if (!request.body) throw new HttpError(400, 'Empty upload');

  const folder = (url.searchParams.get('folder') || 'misc').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'misc';
  const rawName = request.headers.get('x-file-name') || 'file';
  const safeName = decodeURIComponent(rawName)
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(-60) || 'file';
  const key = `media/${folder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${safeName}`;

  await env.BUCKET.put(key, request.body, {
    httpMetadata: { contentType, cacheControl: 'public, max-age=31536000, immutable' },
  });

  // Served by this Worker at /media/..., or straight from R2 if PUBLIC_MEDIA_BASE is an R2 public domain.
  const base = (env.PUBLIC_MEDIA_BASE || url.origin).replace(/\/$/, '');
  return json({ ok: true, key, url: `${base}/${key}` });
}

async function getMedia(request, env, key) {
  if (!key.startsWith('media/') || key.includes('..')) throw new HttpError(404, 'Not found');

  const obj = await env.BUCKET.get(key, { range: request.headers, onlyIf: request.headers });
  if (obj === null) throw new HttpError(404, 'Not found');

  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('etag', obj.httpEtag);
  headers.set('accept-ranges', 'bytes');
  if (!headers.has('cache-control')) headers.set('cache-control', 'public, max-age=31536000, immutable');

  // onlyIf precondition matched (e.g. If-None-Match): object has no body.
  if (!('body' in obj)) return new Response(null, { status: 304, headers });

  let status = 200;
  if (request.headers.has('range') && obj.range) {
    const r = obj.range;
    const offset = 'suffix' in r ? obj.size - r.suffix : r.offset ?? 0;
    const length = 'suffix' in r ? r.suffix : r.length ?? obj.size - offset;
    headers.set('content-range', `bytes ${offset}-${offset + length - 1}/${obj.size}`);
    headers.set('content-length', String(length));
    status = 206;
  } else {
    headers.set('content-length', String(obj.size));
  }
  return new Response(request.method === 'HEAD' ? null : obj.body, { status, headers });
}

/* ------------------------------------------------------------------ */
/* Admin auth: one password, signed short-lived token                  */
/* ------------------------------------------------------------------ */

async function login(request, env) {
  if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET) throw new HttpError(503, 'Admin login is not configured on the server (ADMIN_PASSWORD / SESSION_SECRET)');
  const { password } = await readJson(request);
  // Small fixed delay slows down password guessing.
  await new Promise((r) => setTimeout(r, 400));
  if (typeof password !== 'string' || !(await safeEqual(password, env.ADMIN_PASSWORD))) {
    throw new HttpError(401, 'Wrong password');
  }
  const expiresAt = Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS;
  const payload = b64url(JSON.stringify({ role: 'admin', exp: expiresAt }));
  const sig = await hmac(env.SESSION_SECRET, payload);
  return json({ token: `${payload}.${sig}`, expiresAt: expiresAt * 1000 });
}

async function requireAdmin(request, env) {
  const auth = request.headers.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const [payload, sig] = token.split('.');
  if (!payload || !sig || !env.SESSION_SECRET) throw new HttpError(401, 'Please sign in again');
  const expected = await hmac(env.SESSION_SECRET, payload);
  if (!(await safeEqual(sig, expected))) throw new HttpError(401, 'Please sign in again');
  let data;
  try {
    data = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    throw new HttpError(401, 'Please sign in again');
  }
  if (data.role !== 'admin' || !data.exp || data.exp * 1000 < Date.now()) {
    throw new HttpError(401, 'Session expired, please sign in again');
  }
}

/* ------------------------------------------------------------------ */
/* Leads -> email (via Resend)                                         */
/* ------------------------------------------------------------------ */

const LEAD_FIELDS = ['name', 'company', 'phone', 'email', 'service', 'budget', 'timeline', 'notes', 'source', 'page'];

async function sendLead(request, env) {
  const origin = request.headers.get('origin');
  if (!isAllowedOrigin(origin, env)) throw new HttpError(403, 'Origin not allowed');

  const body = await readJson(request);
  if (body.website) return json({ ok: true }); // honeypot field filled in = bot; pretend success

  const lead = {};
  for (const f of LEAD_FIELDS) {
    if (body[f] != null) lead[f] = String(body[f]).trim().slice(0, f === 'notes' ? 3000 : 300);
  }
  if (!lead.name || (!lead.phone && !lead.email)) throw new HttpError(400, 'Name and a phone number or email are required');

  if (!env.RESEND_API_KEY || !env.LEAD_TO_EMAIL) throw new HttpError(503, 'Lead email is not configured on the server (RESEND_API_KEY / LEAD_TO_EMAIL)');

  const rows = LEAD_FIELDS.filter((f) => lead[f])
    .map((f) => `<tr><td style="padding:6px 12px;color:#64748b;text-transform:capitalize;vertical-align:top">${f}</td><td style="padding:6px 12px;color:#0f172a">${escapeHtml(lead[f]).replace(/\n/g, '<br>')}</td></tr>`)
    .join('');
  const text = LEAD_FIELDS.filter((f) => lead[f]).map((f) => `${f}: ${lead[f]}`).join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.LEAD_FROM_EMAIL || 'LYF ADS Website <onboarding@resend.dev>',
      to: env.LEAD_TO_EMAIL.split(',').map((s) => s.trim()),
      reply_to: lead.email && /.+@.+\..+/.test(lead.email) ? lead.email : undefined,
      subject: `New enquiry: ${lead.name}${lead.service ? ` – ${lead.service}` : ''}`,
      html: `<h2 style="font-family:sans-serif">New website enquiry</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows}</table>`,
      text,
    }),
  });
  if (!res.ok) {
    console.error('Resend error', res.status, await res.text());
    throw new HttpError(502, 'Could not send the email');
  }
  return json({ ok: true });
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extraHeaders },
  });
}

async function readJson(request) {
  try {
    return await request.json();
  } catch {
    throw new HttpError(400, 'Body must be valid JSON');
  }
}

function allowedOrigins(env) {
  return (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim().replace(/\/$/, '')).filter(Boolean);
}

function isAllowedOrigin(origin, env) {
  const list = allowedOrigins(env);
  if (list.length === 0 || list.includes('*')) return true;
  return Boolean(origin) && list.includes(origin);
}

function corsHeaders(request, env) {
  const origin = request.headers.get('origin');
  const list = allowedOrigins(env);
  const allow = list.length === 0 || list.includes('*') ? '*' : list.includes(origin) ? origin : list[0];
  return {
    'access-control-allow-origin': allow,
    'access-control-allow-methods': 'GET, HEAD, POST, PUT, OPTIONS',
    'access-control-allow-headers': 'authorization, content-type, x-file-name, range',
    'access-control-expose-headers': 'content-length, content-range, etag',
    'access-control-max-age': '86400',
    vary: 'Origin',
  };
}

function b64url(str) {
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  return b64url(String.fromCharCode(...new Uint8Array(sig)));
}

// Compare by hashing both sides so timing doesn't leak how much of the value matched.
async function safeEqual(a, b) {
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(a)),
    crypto.subtle.digest('SHA-256', enc.encode(b)),
  ]);
  const x = new Uint8Array(ha);
  const y = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
