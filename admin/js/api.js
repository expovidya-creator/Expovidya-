// ExpoVidya admin — minimal Supabase client (no third-party code).
// Talks to Supabase's documented HTTP APIs: Auth (/auth/v1), Data (/rest/v1),
// Storage (/storage/v1). All access rules are enforced by the database
// (row-level security + logged functions); this file only carries requests.

export const SB_URL = 'https://bplcotcjkgxgyzbozukb.supabase.co';
// Publishable key: safe to be public (the student site uses the same one).
export const SB_KEY = 'sb_publishable_-0omgmZ2UJGZSXBvr9CzXg_p5Euz-2V';

const STORE = 'ev-admin-session';   // sessionStorage: cleared when the tab closes
let session = null;
let refreshing = null;

try { session = JSON.parse(sessionStorage.getItem(STORE) || 'null'); } catch { session = null; }

function save(s) {
  session = s;
  try {
    if (s) sessionStorage.setItem(STORE, JSON.stringify(s));
    else sessionStorage.removeItem(STORE);
  } catch { /* storage blocked: session lives in memory only */ }
}

export function getSession() { return session; }

export function jwtClaims(token) {
  try {
    const p = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(escape(atob(p))));
  } catch { return {}; }
}
export function currentAal() { return session ? jwtClaims(session.access_token).aal || 'aal1' : null; }
export function userId() { return session ? jwtClaims(session.access_token).sub : null; }

// ---------------------------------------------------------------- errors
export class ApiError extends Error {
  constructor(message, status, code) { super(message); this.status = status; this.code = code; }
}

const FRIENDLY = {
  '42501': 'Not allowed. Your admin role cannot do this, or your two-step verification has expired. Sign in again.',
  '23503': 'This item is still used by other items (for example a subject that still has chapters). Move or delete those first.',
  '23505': 'An item with the same unique value already exists (for example the same slug).',
  '23514': 'A value is not allowed (too long, wrong format, or a file in the wrong place for its Free/Premium setting).',
  'PGRST301': 'Your session has expired. Please sign in again.',
};

async function parseError(res) {
  let body = {};
  try { body = await res.json(); } catch { /* not JSON */ }
  const code = body.code || body.error_code || body.error || String(res.status);
  let msg = body.msg || body.message || body.error_description || body.error || res.statusText || 'Request failed';
  // Database messages that start with "ExpoVidya:" are written for people; keep them.
  if (!/ExpoVidya:/.test(msg) && FRIENDLY[code]) msg = FRIENDLY[code];
  if (res.status === 401 && !FRIENDLY[code]) msg = 'Your session has expired. Please sign in again.';
  return new ApiError(msg.replace(/^ExpoVidya:\s*/, ''), res.status, code);
}

// ---------------------------------------------------------------- core fetch
async function ensureFresh() {
  if (!session) return;
  const now = Math.floor(Date.now() / 1000);
  if (session.expires_at && session.expires_at - 60 > now) return;
  if (!refreshing) {
    refreshing = (async () => {
      const res = await fetch(`${SB_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: session.refresh_token }),
      });
      if (!res.ok) { save(null); throw await parseError(res); }
      setSessionFromToken(await res.json());
    })().finally(() => { refreshing = null; });
  }
  await refreshing;
}

function setSessionFromToken(t) {
  save({
    access_token: t.access_token,
    refresh_token: t.refresh_token,
    expires_at: t.expires_at || Math.floor(Date.now() / 1000) + (t.expires_in || 3600),
    email: (t.user && t.user.email) || (session && session.email) || '',
  });
}

async function call(path, { method = 'GET', body, headers = {}, raw = false, auth = true } = {}) {
  if (auth) await ensureFresh();
  const h = { apikey: SB_KEY, ...headers };
  if (auth && session) h.Authorization = `Bearer ${session.access_token}`;
  let payload = body;
  if (body !== undefined && !(body instanceof Blob) && !(body instanceof File)) {
    h['Content-Type'] = h['Content-Type'] || 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(SB_URL + path, { method, headers: h, body: payload });
  if (!res.ok) {
    const err = await parseError(res);
    if (res.status === 401) window.dispatchEvent(new CustomEvent('ev-auth-expired'));
    throw err;
  }
  if (raw) return res;
  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

// ---------------------------------------------------------------- auth
export const auth = {
  async signIn(email, password) {
    const t = await call('/auth/v1/token?grant_type=password', {
      method: 'POST', body: { email, password }, auth: false,
    });
    setSessionFromToken(t);
  },
  async signOut() {
    try { if (session) await call('/auth/v1/logout?scope=local', { method: 'POST' }); }
    catch { /* already expired: nothing to revoke */ }
    save(null);
  },
  forget() { save(null); },
  async user() { return call('/auth/v1/user'); },
  async factors() {
    const u = await call('/auth/v1/user');
    return (u.factors || []).filter(f => f.factor_type === 'totp');
  },
  async enrollTotp() {
    return call('/auth/v1/factors', {
      method: 'POST',
      body: { factor_type: 'totp', friendly_name: `ExpoVidya admin ${new Date().toISOString().slice(0, 10)}`, issuer: 'ExpoVidya Admin' },
    });
  },
  async unenroll(factorId) { return call(`/auth/v1/factors/${encodeURIComponent(factorId)}`, { method: 'DELETE' }); },
  async verifyTotp(factorId, code) {
    const ch = await call(`/auth/v1/factors/${encodeURIComponent(factorId)}/challenge`, { method: 'POST', body: {} });
    const t = await call(`/auth/v1/factors/${encodeURIComponent(factorId)}/verify`, {
      method: 'POST', body: { challenge_id: ch.id, code },
    });
    setSessionFromToken(t);   // new token carries aal2
  },
};

// ---------------------------------------------------------------- data
// db.select('subjects', 'select=*&order=sort_order') -> rows
export const db = {
  async select(table, query = 'select=*', { count = false } = {}) {
    const res = await call(`/rest/v1/${table}?${query}`, {
      headers: count ? { Prefer: 'count=exact' } : {}, raw: true,
    });
    const rows = await res.json();
    if (!count) return rows;
    const range = res.headers.get('content-range') || '';
    const total = Number(range.split('/')[1]);
    return { rows, total: Number.isFinite(total) ? total : rows.length };
  },
  async insert(table, row) {
    const r = await call(`/rest/v1/${table}`, { method: 'POST', body: row, headers: { Prefer: 'return=representation' } });
    return r && r[0];
  },
  async update(table, filter, patch) {
    const r = await call(`/rest/v1/${table}?${filter}`, { method: 'PATCH', body: patch, headers: { Prefer: 'return=representation' } });
    if (!r || !r.length) throw new ApiError('Nothing was changed. The item may have been deleted, or your role cannot change it.', 404, 'none');
    return r[0];
  },
  async remove(table, filter) {
    const r = await call(`/rest/v1/${table}?${filter}`, { method: 'DELETE', headers: { Prefer: 'return=representation' } });
    if (!r || !r.length) throw new ApiError('Nothing was deleted. The item may already be gone, or your role cannot delete it.', 404, 'none');
    return r[0];
  },
  async rpc(fn, args = {}) { return call(`/rest/v1/rpc/${fn}`, { method: 'POST', body: args }); },
};

// ---------------------------------------------------------------- storage
const encPath = p => p.split('/').map(encodeURIComponent).join('/');

export const storage = {
  async upload(bucket, path, file) {
    return call(`/storage/v1/object/${bucket}/${encPath(path)}`, {
      method: 'POST', body: file,
      headers: { 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false', 'cache-control': '3600' },
    });
  },
  async remove(bucket, paths) {
    if (!paths.length) return null;
    return call(`/storage/v1/object/${bucket}`, { method: 'DELETE', body: { prefixes: paths } });
  },
  async download(bucket, path) {
    const res = await call(`/storage/v1/object/authenticated/${bucket}/${encPath(path)}`, { raw: true });
    return res.blob();
  },
  // Short-lived link for an admin preview (5 minutes).
  async signedUrl(bucket, path, seconds = 300) {
    const r = await call(`/storage/v1/object/sign/${bucket}/${encPath(path)}`, { method: 'POST', body: { expiresIn: seconds } });
    const u = r.signedURL || r.signedUrl;
    return u.startsWith('http') ? u : `${SB_URL}/storage/v1${u}`;
  },
};
