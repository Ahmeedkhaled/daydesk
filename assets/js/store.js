/* DayDesk data layer.
 * cloud  – Supabase: email one-time code sign-in, one document per account, row-level security.
 * local  – no Supabase config: a single device, keyed by name (used for offline preview only).
 * Every save lands in the local mirror first, so a dropped request never loses writing. */
const Store = (() => {
  const CFG = window.DAYDESK_CONFIG || {};
  const URL_ = (CFG.SUPABASE_URL || '').replace(/\/+$/, '');
  const KEY = CFG.SUPABASE_ANON_KEY || '';
  const cloud = Boolean(URL_ && KEY);

  const K = {
    auth: 'daydesk.auth.v3',
    desk: n => 'daydesk.desk.' + n,
    names: 'daydesk.names.v3',
    prefs: 'daydesk.prefs.v2'
  };
  const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  const drop = k => { try { localStorage.removeItem(k); } catch {} };

  const NAME_RE = /^[\p{L}\p{N}._-]{2,24}$/u;
  function nameError(name) {
    const n = String(name || '').trim();
    if (!n) return 'empty';
    if (n.length < 2) return 'short';
    if (n.length > 24) return 'long';
    if (!NAME_RE.test(n)) return 'chars';
    return null;
  }

  let session = read(K.auth, null);
  const isFresh = s => s && s.expires_at && s.expires_at - 30000 > Date.now();

  function storeSession(j) {
    session = {
      access: j.access_token,
      refresh: j.refresh_token,
      expires_at: Date.now() + (j.expires_in || 3600) * 1000,
      user: j.user ? { id: j.user.id, email: j.user.email } : (session && session.user) || null
    };
    write(K.auth, session);
    return session;
  }

  async function raw(path, { method = 'GET', body, token, headers = {} } = {}) {
    const res = await fetch(URL_ + path, {
      method,
      headers: Object.assign({
        'apikey': KEY,
        'Authorization': 'Bearer ' + (token || KEY),
        'Content-Type': 'application/json'
      }, headers),
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    return { ok: res.ok, status: res.status, data };
  }

  async function authed(path, opts = {}) {
    if (!session) throw new Error('not_signed_in');
    if (!isFresh(session) && session.refresh) {
      const r = await raw('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: session.refresh } });
      if (r.ok) storeSession(r.data); else { session = null; drop(K.auth); throw new Error('session_expired'); }
    }
    let r = await raw(path, Object.assign({}, opts, { token: session.access }));
    if (r.status === 401 && session.refresh) {
      const rr = await raw('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: session.refresh } });
      if (rr.ok) { storeSession(rr.data); r = await raw(path, Object.assign({}, opts, { token: session.access })); }
    }
    return r;
  }

  /* ---- local registry (offline preview only) ---- */
  const localNames = () => read(K.names, {});

  const norm = name => String(name || '').trim().normalize('NFKC').toLowerCase();

  return {
    cloud,
    norm,
    nameError,
    mode() { return cloud ? 'cloud' : 'local'; },

    /* ---------- auth ---------- */
    session: {
      get: () => session,
      signedIn: () => Boolean(session && session.access),
      clear() { session = null; drop(K.auth); }
    },

    async signUp(email, password) {
      const r = await raw('/auth/v1/signup', { method: 'POST', body: { email: String(email).trim(), password: String(password) } });
      if (!r.ok) throw new Error((r.data && (r.data.msg || r.data.error_description || r.data.error)) || 'signup_failed');
      if (r.data && r.data.access_token) { storeSession(r.data); return { signedIn: true }; }
      return { signedIn: false };
    },

    async signIn(email, password) {
      const r = await raw('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: { email: String(email).trim(), password: String(password) }
      });
      if (!r.ok) throw new Error((r.data && (r.data.error_description || r.data.msg || r.data.error)) || 'signin_failed');
      storeSession(r.data);
      return session;
    },

    async recover(email) {
      const r = await raw('/auth/v1/recover', { method: 'POST', body: { email: String(email).trim() } });
      return r.ok;
    },

    /* magic-link return: #access_token=...&refresh_token=... */
    adoptHashTokens(hash) {
      const p = new URLSearchParams(String(hash || '').replace(/^#/, ''));
      const at = p.get('access_token'), rt = p.get('refresh_token');
      if (!at || !rt) return false;
      storeSession({ access_token: at, refresh_token: rt, expires_in: Number(p.get('expires_in') || 3600) });
      return true;
    },

    async signOut() {
      try { if (session) await raw('/auth/v1/logout', { method: 'POST', token: session.access }); } catch {}
      session = null; drop(K.auth);
    },

    /* ---------- profile ---------- */
    async profile() {
      if (!cloud || !session) return null;
      const r = await authed('/rest/v1/profiles?select=username&id=eq.' + encodeURIComponent(session.user.id));
      if (!r.ok) return null;
      return (Array.isArray(r.data) && r.data[0]) ? r.data[0] : null;
    },

    async available(name) {
      const e = nameError(name);
      if (e) return { ok: false, reason: e };
      if (!cloud) return { ok: true, taken: Boolean(localNames()[String(name).trim().toLowerCase()]) };
      const r = await authed('/rest/v1/rpc/username_taken', { method: 'POST', body: { p_username: String(name).trim() } });
      if (!r.ok) return { ok: false, reason: 'offline' };
      return { ok: true, taken: Boolean(r.data) };
    },

    async claim(name) {
      if (!cloud) {
        const reg = localNames(); const k = String(name).trim().toLowerCase();
        if (reg[k]) return { ok: false, error: 'taken' };
        reg[k] = String(name).trim(); write(K.names, reg);
        return { ok: true, username: String(name).trim() };
      }
      const r = await authed('/rest/v1/rpc/claim_username', { method: 'POST', body: { p_username: String(name).trim() } });
      if (!r.ok) return { ok: false, error: 'offline' };
      return r.data || { ok: false, error: 'unknown' };
    },

    /* ---------- desk ---------- */
    async loadDesk(key) {
      if (!cloud) return read(K.desk(key), null);
      if (!session) return null;
      const r = await authed('/rest/v1/desks?select=data&user_id=eq.' + encodeURIComponent(session.user.id));
      if (!r.ok) return read(K.desk(key), null);
      const row = Array.isArray(r.data) ? r.data[0] : null;
      const data = row && row.data && Object.keys(row.data).length ? row.data : read(K.desk(key), null);
      return data;
    },

    async saveDesk(key, data) {
      write(K.desk(key), data);
      if (!cloud || !session) return { ok: true, mode: 'local' };
      const r = await authed('/rest/v1/rpc/save_desk', { method: 'POST', body: { p_data: data } });
      return { ok: r.ok, mode: r.ok ? 'cloud' : 'local', error: r.ok ? undefined : String((r.data && r.data.message) || r.status) };
    },

    async rpc(name, body) {
      const r = await authed('/rest/v1/rpc/' + name, { method: 'POST', body: body || {} });
      if (!r.ok) throw new Error('rpc:' + name + ':' + r.status);
      return r.data;
    },

    async savePushSub(sub) {
      const r = await authed('/rest/v1/push_subs?on_conflict=endpoint', {
        method: 'POST',
        body: { user_id: session.user.id, endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth, ua: navigator.userAgent.slice(0, 200) },
        headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }
      });
      return r.ok;
    },

    async dropPushSub(endpoint) {
      const r = await authed('/rest/v1/push_subs?endpoint=eq.' + encodeURIComponent(endpoint), { method: 'DELETE' });
      return r.ok;
    },

    async deleteDesk(key) {
      drop(K.desk(key));
      if (!cloud || !session) return true;
      const r = await authed('/rest/v1/rpc/delete_desk', { method: 'POST', body: {} });
      return r.ok;
    },

    prefs: { get: () => read(K.prefs, {}), set: v => write(K.prefs, v) }
  };
})();
