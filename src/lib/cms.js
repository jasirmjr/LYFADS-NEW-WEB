// Client for the LYF ADS CMS Worker (see /worker). No database: content lives as JSON in R2.

const API = (import.meta.env.VITE_CMS_API_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'lyf_admin_token';

export const isCmsConfigured = () => Boolean(API);

async function request(path, options = {}) {
  if (!API) throw new Error('VITE_CMS_API_URL is not set, so the admin panel is not connected yet.');
  const res = await fetch(`${API}${path}`, options);
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

/* ---------------- Public content ---------------- */

// Returns the published JSON for `key`, or null if nothing has been published yet.
// `fresh` skips the browser cache (used by the admin panel right after saving).
export async function fetchContent(key, { fresh = false } = {}) {
  if (!API) return null;
  try {
    return await request(`/content/${key}`, fresh ? { cache: 'no-store' } : {});
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

/* ---------------- Admin session ---------------- */

export function getAdminSession() {
  try {
    const raw = localStorage.getItem(TOKEN_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session.token || session.expiresAt < Date.now()) {
      localStorage.removeItem(TOKEN_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export async function adminLogin(password) {
  const session = await request('/auth/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  try {
    localStorage.setItem(TOKEN_KEY, JSON.stringify(session));
  } catch {
    /* storage blocked: session lasts for this page only */
  }
  return session;
}

export function adminLogout() {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

function authHeaders() {
  const session = getAdminSession();
  if (!session) {
    const err = new Error('Your session expired. Please sign in again.');
    err.status = 401;
    throw err;
  }
  return { authorization: `Bearer ${session.token}` };
}

/* ---------------- Admin writes ---------------- */

export async function saveContent(key, data) {
  return request(`/content/${key}`, {
    method: 'PUT',
    headers: { ...authHeaders(), 'content-type': 'application/json' },
    body: JSON.stringify(data),
  });
}

// Uploads one file to R2 and returns its public URL.
export async function uploadFile(file, folder = 'misc') {
  const { url } = await request(`/upload?folder=${encodeURIComponent(folder)}`, {
    method: 'POST',
    headers: {
      ...authHeaders(),
      'content-type': file.type || 'application/octet-stream',
      'x-file-name': encodeURIComponent(file.name),
    },
    body: file,
  });
  return url;
}

/* ---------------- Leads ---------------- */

export async function sendLeadEmail(lead) {
  return request('/lead', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...lead, page: window.location.href }),
  });
}
