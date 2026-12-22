/* DayDesk app: boot, welcome, lock, shell, views, events. */
(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const todayISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const debounce = (fn, ms) => { let h; return (...a) => { clearTimeout(h); h = setTimeout(() => fn(...a), ms); }; };


  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>',
    beads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="3.6" r="1.5"/><circle cx="17.6" cy="6.4" r="1.5"/><circle cx="19.6" cy="12" r="1.5"/><circle cx="17.6" cy="17.6" r="1.5"/><circle cx="12" cy="20.4" r="1.5"/><circle cx="6.4" cy="17.6" r="1.5"/><circle cx="4.4" cy="12" r="1.5"/><circle cx="6.4" cy="6.4" r="1.5"/></svg>',
    db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/><path d="M4.5 11.5v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8h5M9 12h7M9 15.5h5"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 8h13v6.5a4.5 4.5 0 0 1-4.5 4.5H8.5A4.5 4.5 0 0 1 4 14.5z"/><path d="M17 9.5h1.6a2.4 2.4 0 0 1 0 4.8H17"/><path d="M7 3.5v2M11 3.5v2"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.9 12.2h9.2L17.5 7"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/></svg>',
    math: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 7h6M8 4v6M14.5 16.5l4 4M18.5 16.5l-4 4"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9.5 17h5M10.5 20h3"/><path d="M12 3.5a6 6 0 0 0-3.5 10.9V17h7v-2.6A6 6 0 0 0 12 3.5z"/></svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="7" height="7" rx="1.6"/><rect x="13.5" y="5" width="7" height="7" rx="1.6"/><rect x="3.5" y="15" width="7" height="5" rx="1.6"/><rect x="13.5" y="15" width="7" height="5" rx="1.6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 4l16 16"/><path d="M9.5 9.6A3 3 0 0 0 12 15a3 3 0 0 0 2.4-1.2"/><path d="M6.4 6.7C4.2 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1"/><path d="M17.8 15.3c2-1.6 3.7-3.3 3.7-3.3S18 5.5 12 5.5c-1 0-1.9.2-2.8.5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="4" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4"/></svg>'
  };
  const ico = (n, cls) => `<span class="${cls || 'ico'}" aria-hidden="true">${ICON[n] || ''}</span>`;
  const displayName = () => String(S.name || '').replace(/^./, c => c.toUpperCase());

  const PRI = ['High', 'Medium', 'Low'];
  const CAT = ['Work', 'Study', 'Personal', 'Health', 'Fun'];
  const STATUS = ['To do', 'Doing', 'Done'];
  const REPEAT = ['none', 'daily', 'weekly', 'monthly'];

  /* ---------- state ---------- */
  const S = {
    name: null, doc: null, key: null, salt: null,
    route: 'today', pageId: null,
    filter: { q: '', cat: 'All', status: 'All', sort: 'due' },
    timer: { left: 1500, running: false, handle: null, total: 1500 },
    online: Store.mode() === 'cloud',
    booted: false,
    day: null, lastMoved: null, splitText: ''
  };

  function blankDoc() {
    return {
      v: 2,
      tasks: [],
      pages: [{ id: 'p-' + uid(), title: t('pg.untitled'), body: '', updated: Date.now() }],
      games: { best: {} },
      prefs: { voice: true, praise: 'm' },
      meta: { created: Date.now(), updated: Date.now() }
    };
  }
  function normalize(d) {
    const b = blankDoc();
    const doc = (d && typeof d === 'object') ? d : b;
    doc.v = 2;
    doc.tasks = Array.isArray(doc.tasks) ? doc.tasks.filter(x => x && typeof x === 'object') : [];
    doc.tasks.forEach(x => {
      x.id = x.id || uid();
      x.title = String(x.title || '').slice(0, 200);
      x.pri = PRI.includes(x.pri) ? x.pri : 'Medium';
      x.cat = CAT.includes(x.cat) ? x.cat : 'Work';
      x.status = STATUS.includes(x.status) ? x.status : 'To do';
      x.due = x.due || '';
      x.at = /^\d{2}:\d{2}$/.test(x.at || '') ? x.at : '';
      x.repeat = REPEAT.includes(x.repeat) ? x.repeat : 'none';
    });
    doc.pages = Array.isArray(doc.pages) && doc.pages.length ? doc.pages : b.pages;
    doc.pages.forEach(p => { p.id = p.id || uid(); p.title = String(p.title || ''); p.body = String(p.body || ''); });
    doc.games = doc.games && typeof doc.games === 'object' ? doc.games : { best: {} };
    doc.games.best = doc.games.best || {};
    doc.prefs = Object.assign({ voice: true, praise: 'm' }, doc.prefs || {});
    doc.meta = Object.assign({ created: Date.now(), updated: Date.now() }, doc.meta || {});
    return doc;
  }

  /* ---------- ui helpers ---------- */
  function setStatus(kind, text) {
    const el = $('#status');
    if (!el) return;
    el.className = 'status-line ' + (kind || '');
    el.textContent = text || '';
  }
  function toast(msg) {
    const box = $('#toasts');
    const d = document.createElement('div');
    d.className = 'toast';
    d.textContent = msg;
    box.append(d);
    setTimeout(() => d.remove(), 3200);
  }
  function speak(text) {
    const prefs = S.doc && S.doc.prefs;
    if (!prefs || prefs.voice === false) return;
    try {
      if (!window.speechSynthesis) return;
      const u = new SpeechSynthesisUtterance(String(text).replace(/[^\p{L}\p{N} ,.!?]/gu, ''));
      u.lang = I18N.lang === 'ar' ? 'ar-EG' : 'en-US';
      u.rate = 1; speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch {}
  }
  /* his own recording, played when a task is marked done. Shared app asset,
     on by default, switchable per user, and it never blocks marking the task. */
  const DONE_SOUND = 'assets/audio/done.mp3';
  let doneAudio = null;
  function doneSoundAllowed() {
    const prefs = (S.doc && S.doc.prefs) || {};
    return prefs.sound !== false;
  }
  function playDoneSound() {
    if (!doneSoundAllowed()) return;
    try {
      if (!doneAudio) {
        doneAudio = new Audio(DONE_SOUND);
        doneAudio.preload = 'auto';
        doneAudio.volume = 1;
      }
      doneAudio.pause();
      doneAudio.currentTime = 0;
      const pr = doneAudio.play();
      if (pr && pr.catch) pr.catch(() => {});
    } catch (e) {}
  }

  function party() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (S.route !== 'today') return;            /* never over the table, pages or games */
    const colours = ['#6d4aff', '#e0408f', '#ffd54a', '#0d9488', '#f97316'];
    for (let i = 0; i < 12; i++) {
      const e = document.createElement('i');
      e.className = 'confetti';
      e.style.left = (28 + Math.random() * 44) + 'vw';
      e.style.background = colours[i % colours.length];
      e.style.animationDelay = Math.random() * .18 + 's';
      document.body.append(e);
      setTimeout(() => e.remove(), 1300);
    }
  }
  function praise(silent) {
    const prefs = (S.doc && S.doc.prefs) || {};
    const list = I18N.lang === 'ar'
      ? (t(prefs.praise === 'f' ? 'praise.f' : 'praise.m'))
      : t('praise.en');
    const line = Array.isArray(list) ? list[Math.floor(Math.random() * list.length)] : list;
    toast(line);
    if (I18N.lang === 'ar' && !silent) speak(line);
  }

  /* ---------- save pipeline ---------- */
  let saveTimer = null, saving = false, again = false;
  function touch() {
    if (!S.doc) return;
    S.doc.meta.updated = Date.now();
    setStatus('busy', t('msg.saving'));
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 600);
  }
  async function flush() {
    if (!S.doc || !S.name) return;
    if (Saving()) { again = true; return; }
    saving = true;
    try {
      const r = await Store.saveDesk(Store.norm(S.name), S.doc);
      syncReminders();
      setStatus(r.ok ? 'ok' : 'bad', r.ok ? (r.mode === 'cloud' ? t('msg.saved') : t('msg.savedLocal')) : t('msg.offline'));
    } catch (e) {
      setStatus('bad', t('msg.retry'));
      clearTimeout(saveTimer);
      saveTimer = setTimeout(flush, 4000);
    }
    saving = false;
    if (again) { again = false; flush(); }
  }
  const Saving = () => saving;
  window.addEventListener('beforeunload', () => { if (saveTimer) { clearTimeout(saveTimer); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && saveTimer) { clearTimeout(saveTimer); flush(); } });

  /* ---------- closing panels ---------- */
  /* A close must never depend on the dialog API alone: try it, then strip the open
   * attribute and any open class, then hide as a last resort. Nothing here throws. */
  function closeSheet(dlg) {
    if (!dlg) return;
    let closed = false;
    try { if (typeof dlg.close === 'function' && dlg.open) { dlg.close(); closed = !dlg.open; } } catch (e) { closed = false; }
    try { dlg.removeAttribute('open'); } catch {}
    try { dlg.classList.remove('open'); } catch {}
    try { if (!closed && dlg.open) dlg.style.display = 'none'; } catch {}
    try { const sc = document.getElementById('scrim'); if (sc) sc.hidden = true; } catch {}
  }

  /* ---------- self-update ---------- */
  const BUILD = (window.DAYDESK_CONFIG && window.DAYDESK_CONFIG.VERSION) || '0';
  let updateChecking = false;

  async function checkForUpdate(manual) {
    if (updateChecking) return false;
    updateChecking = true;
    let newer = false;
    try {
      const res = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        const j = await res.json();
        if (j && j.version && String(j.version) !== String(BUILD)) { newer = true; showUpdate(j.version); }
      }
    } catch {}
    updateChecking = false;
    if (manual && !newer) toast(t('up.latest'));
    return newer;
  }

  function showUpdate(v) {
    const bar = $('#updateBar');
    if (!bar) return;
    bar.dataset.version = v;
    const txt = $('#updateText'); if (txt) txt.textContent = t('up.new', { v: v });
    const btn = $('#updateBtn'); if (btn) btn.textContent = t('up.btn');
    bar.hidden = false;
  }

  async function applyUpdate() {
    const bar = $('#updateBar');
    const v = (bar && bar.dataset.version) || String(Date.now());
    const btn = $('#updateBtn');
    if (btn) { btn.disabled = true; btn.textContent = t('up.working'); }
    try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch {}
    try { const reg = await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch {}
    try { location.replace(location.pathname + '?v=' + encodeURIComponent(v) + location.hash); }
    catch { location.reload(); }
  }

  function watchForNewWorker() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (sessionStorage.getItem('dd-reloaded') === '1') return;
      sessionStorage.setItem('dd-reloaded', '1');
      location.reload();
    });
    if (navigator.serviceWorker.controller) sessionStorage.removeItem('dd-reloaded');
  }

  /* ---------- theme + language ---------- */
  function applyPrefs() {
    const p = Store.prefs.get() || {};
    document.documentElement.dataset.theme = p.theme || 'auto';
    document.documentElement.lang = I18N.lang;
    document.documentElement.dir = I18N.dir;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = t(el.dataset.i18n);
      if (typeof v === 'string') el.textContent = v;
    });
    const lb = document.getElementById('langBtn');
    if (lb) lb.textContent = I18N.lang === 'ar' ? 'English' : 'العربية';
    const title = document.querySelector('title');
    if (title) title.textContent = I18N.lang === 'ar' ? 'DayDesk — نظّم يومك' : 'DayDesk — plan your day, finish what matters';
  }

  /* ---------- sign in (email + password) ---------- */
  let pendingConfirm = null;

  function setCard(html) { const el = $('#authCard'); if (el) el.innerHTML = html; }

  function showWelcome(step) {
    $('#shell').hidden = true;
    $('#welcome').hidden = false;
    $('#storageMode').textContent = t(Store.cloud ? 'mode.cloud' : 'mode.local');
    const vl = $('#verLabel'); if (vl) vl.textContent = window.DAYDESK_CONFIG.VERSION || '';
    const repo = $('#repoLink');
    if (window.DAYDESK_CONFIG.REPO_URL) { repo.href = window.DAYDESK_CONFIG.REPO_URL; repo.hidden = false; }
    if (step === 'signup') signUpStep();
    else if (step === 'name') nameStep();
    else if (step === 'reset') resetStep();
    else signInStep();
  }

  const validEmail = e => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(e).trim());

  function authTabs(mode) {
    return `<div class="auth-tabs">
      <button type="button" class="auth-tab ${mode === 'in' ? 'on' : ''}" data-auth="signin">${esc(t('a2.signIn'))}</button>
      <button type="button" class="auth-tab ${mode === 'up' ? 'on' : ''}" data-auth="signup">${esc(t('a2.signUp'))}</button>
    </div>`;
  }

  function signInStep(msg) {
    setCard(`${authTabs('in')}
      <form id="signinForm" autocomplete="on">
        <label class="field-label" for="emailInput">${esc(t('a2.email'))}</label>
        <div class="input-wrap"><input id="emailInput" name="email" type="email" placeholder="you@example.com" autocomplete="email" required></div>
        <label class="field-label" for="passInput" style="margin-top:12px">${esc(t('a2.password'))}</label>
        <div class="input-wrap"><input id="passInput" name="password" type="password" placeholder="••••••••" autocomplete="current-password" required><button type="button" class="reveal" data-reveal="passInput" aria-label="${esc(t('a2.show'))}" aria-pressed="false">${ico('eye')}</button></div>
        <div class="enter-row" style="margin-top:14px">
          <button class="btn primary big" type="submit" style="flex:1">${esc(t('a2.enter'))}</button>
        </div>
        <p class="hint" id="authHint" role="status" aria-live="polite">${esc(msg || t('a2.signInHint'))}</p>
        <button class="btn quiet" type="button" data-auth="reset">${esc(t('a2.forgot'))}</button>
      </form>`);
    const f = $('#signinForm');
    setTimeout(() => $('#emailInput') && $('#emailInput').focus(), 60);
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const email = $('#emailInput').value.trim();
      const pass = $('#passInput').value;
      if (!validEmail(email)) { $('#authHint').textContent = t('a2.badEmail'); return; }
      if (!pass) { $('#authHint').textContent = t('a2.badPass'); return; }
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      $('#authHint').textContent = t('a2.checking');
      try {
        await Store.signIn(email, pass);
        await afterSignIn();
      } catch (err) {
        $('#authHint').textContent = t('a2.wrong');
        btn.disabled = false;
      }
    });
  }

  function signUpStep(msg) {
    setCard(`${authTabs('up')}
      <form id="signupForm" autocomplete="on">
        <label class="field-label" for="emailUp">${esc(t('a2.email'))}</label>
        <div class="input-wrap"><input id="emailUp" name="email" type="email" placeholder="you@example.com" autocomplete="email" required></div>
        <label class="field-label" for="passUp" style="margin-top:12px">${esc(t('a2.choosePassword'))}</label>
        <div class="input-wrap"><input id="passUp" name="password" type="password" placeholder="${esc(t('a2.passRule'))}" autocomplete="new-password" minlength="8" required><button type="button" class="reveal" data-reveal="passUp" aria-label="${esc(t('a2.show'))}" aria-pressed="false">${ico('eye')}</button></div>
        <label class="field-label" for="passUp2" style="margin-top:12px">${esc(t('a2.repeat'))}</label>
        <div class="input-wrap"><input id="passUp2" name="password2" type="password" placeholder="••••••••" autocomplete="new-password" required><button type="button" class="reveal" data-reveal="passUp2" aria-label="${esc(t('a2.show'))}" aria-pressed="false">${ico('eye')}</button></div>
        <div class="enter-row" style="margin-top:14px">
          <button class="btn primary big" type="submit" style="flex:1">${esc(t('a2.create'))}</button>
        </div>
        <p class="hint" id="authHint" role="status" aria-live="polite">${esc(msg || t('a2.signUpHint'))}</p>
      </form>`);
    const f = $('#signupForm');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const email = $('#emailUp').value.trim();
      const p1 = $('#passUp').value, p2 = $('#passUp2').value;
      if (!validEmail(email)) { $('#authHint').textContent = t('a2.badEmail'); return; }
      if (p1.length < 8) { $('#authHint').textContent = t('a2.passShort'); return; }
      if (p1 !== p2) { $('#authHint').textContent = t('a2.passMismatch'); return; }
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      $('#authHint').textContent = t('a2.working');
      try {
        const r = await Store.signUp(email, p1);
        if (!r.signedIn) { $('#authHint').textContent = t('a2.confirmNeeded'); btn.disabled = false; return; }
        nameStep();
      } catch (err) {
        const msgText = String(err.message || '');
        $('#authHint').textContent = /already|registered|exists/i.test(msgText) ? t('a2.emailTaken') : t('a2.signupFail');
        btn.disabled = false;
      }
    });
  }

  function resetStep() {
    setCard(`<form id="resetForm" autocomplete="on">
      <p class="field-label">${esc(t('a2.resetTitle'))}</p>
      <p class="hint" style="margin:-4px 0 12px">${esc(t('a2.resetBody'))}</p>
      <div class="input-wrap"><input id="resetEmail" name="email" type="email" placeholder="you@example.com" autocomplete="email" required></div>
      <div class="enter-row" style="margin-top:14px">
        <button class="btn primary big" type="submit" style="flex:1">${esc(t('a2.resetSend'))}</button>
        <button class="btn big" type="button" data-auth="signin">${esc(t('a2.back'))}</button>
      </div>
      <p class="hint" id="authHint" role="status" aria-live="polite"></p>
    </form>`);
    const f = $('#resetForm');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const email = $('#resetEmail').value.trim();
      if (!validEmail(email)) { $('#authHint').textContent = t('a2.badEmail'); return; }
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      const ok = await Store.recover(email);
      $('#authHint').textContent = ok ? t('a2.resetSent') : t('a2.resetFail');
      btn.disabled = false;
    });
  }

  function nameStep(msg) {
    setCard(`<form id="nameForm" autocomplete="off">
      <label class="field-label" for="nameInput">${esc(t('a.nameLabel'))}</label>
      <div class="enter-row">
        <div class="input-wrap"><span class="at" aria-hidden="true">@</span><input id="nameInput" name="name" type="text" placeholder="${esc(t('w.ph'))}" maxlength="24" autocapitalize="off" spellcheck="false"></div>
        <button class="btn primary big" type="submit">${esc(t('a.claim'))}</button>
      </div>
      <p class="hint" id="authHint">${esc(t('w.hint2'))}</p>
      ${msg ? `<p class="hint" style="color:var(--hi)">${esc(msg)}</p>` : ''}
      <button class="btn quiet" type="button" data-auth="signout" style="margin-top:6px">${esc(t('a.signOut'))}</button>
    </form>`);
    const f = $('#nameForm');
    setTimeout(() => $('#nameInput') && $('#nameInput').focus(), 60);
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const name = $('#nameInput').value.trim();
      const err = Store.nameError(name);
      if (err) { $('#authHint').textContent = nameErrorMsg(err); return; }
      const btn = f.querySelector('button[type=submit]'); btn.disabled = true;
      $('#authHint').textContent = t('a.checking');
      const av = await Store.available(name);
      if (!av.ok) { $('#authHint').textContent = t('msg.errOffline'); btn.disabled = false; return; }
      if (av.taken) { $('#authHint').textContent = t('msg.taken'); btn.disabled = false; return; }
      const r = await Store.claim(name);
      if (!r.ok) {
        $('#authHint').textContent = r.error === 'taken' ? t('msg.taken') : t('msg.errOffline');
        btn.disabled = false; return;
      }
      await openDesk(r.username || name);
    });
  }

  function nameErrorMsg(err) {
    return { empty: t('msg.errEmpty'), short: t('msg.errShort'), long: t('msg.errLong'), chars: t('msg.errChars') }[err] || t('msg.errEmpty');
  }

  async function afterSignIn() {
    const prof = await Store.profile();
    if (prof && prof.username) await openDesk(prof.username);
    else nameStep();
  }

  async function openDesk(username) {
    S.name = username;
    let data = null;
    try { data = await Store.loadDesk(Store.norm(username)); } catch { data = null; }
    S.doc = normalize(data || blankDoc());
    S.pageId = S.doc.pages[0].id;
    seedWard();
    resetDailyTasks();
    enterApp(!data);
  }

  /* ---------- الورد: a full page, like any other section ---------- */
  function openWard(tabName) {
    if (!S.doc) return;
    const hour = new Date().getHours();
    Ward.setTab(tabName || (hour < 12 ? 'morning' : 'evening'));
    go('ward');
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function closeWard() { go('today'); }

  /* every desk gets the two standing ورد tasks the first time it is opened */
  function seedWard() {
    const d = S.doc;
    if (!d) return;
    if (!d.meta || typeof d.meta !== 'object') d.meta = { created: Date.now(), updated: Date.now() };
    if (d.meta.wardSeeded) return;
    const has = title => d.tasks.some(x => String(x.title || '').trim() === title);
    const tdy = todayISO();
    const add = title => {
      if (has(title)) return;
      d.tasks.unshift({ id: uid(), title, pri: 'Medium', cat: 'Personal', status: 'To do', due: tdy, at: '', repeat: 'daily', created: Date.now() });
    };
    add(t('wd.taskAdhkar'));
    add(t('wd.taskQuran'));
    d.meta.wardSeeded = true;
    touch();
  }

  let dhikrTimer = null;
  let lastDhikr = 0;
  let dhikrHide = null;
  function checkDhikr(force) {
    if (!S.doc || !S.booted) return;
    const cfg = Ward.ward().dhikr;
    const every = Number(cfg.every) || 0;
    if (!force && !every) return;
    const h = new Date().getHours();
    if (!force && (h < Number(cfg.from) || h >= Number(cfg.to))) return;
    if (!force && Date.now() - lastDhikr < every * 60000) return;
    lastDhikr = Date.now();
    const list = Ward.dhikr();
    const item = list[Math.floor(Math.random() * list.length)];
    const bar = $('#dhikrBar');
    const txt = $('#dhikrText');
    if (!bar || !txt) return;
    txt.textContent = item.text;
    bar.hidden = false;
    clearTimeout(dhikrHide);
    dhikrHide = setTimeout(() => { bar.hidden = true; }, 90000);
    showDhikrNotification(item.text);
  }

  /* a system notification only while the app is open and only if he allowed it:
   * no background push scheduling, so nothing gets flagged as spam. */
  function showDhikrNotification(text) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const opts = { body: text, tag: 'daydesk-dhikr', renotify: false, silent: false, icon: 'assets/favicon.svg', data: { url: './#today' } };
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(reg => { if (reg && reg.showNotification) reg.showNotification(t('wd.title'), opts); }).catch(() => {});
      } else {
        new Notification(t('wd.title'), opts);
      }
    } catch {}
  }
  function startDhikrClock() {
    clearInterval(dhikrTimer);
    dhikrTimer = setInterval(() => checkDhikr(false), 15 * 1000);
    setTimeout(() => checkDhikr(false), 12000);
  }

  /* ---------- routing ---------- */
  const ROUTES = ['today', 'database', 'report', 'pages', 'break', 'ward'];
  function go(route) {
    if (!ROUTES.includes(route)) route = 'today';
    S.route = route;
    try { history.replaceState(null, '', '#' + route); } catch {}
    render();
  }
  function enterApp(isNew) {
    S.booted = true;
    $('#welcome').hidden = true;
    $('#shell').hidden = false;
    const h = (location.hash || '').slice(1);
    S.route = ROUTES.includes(h) ? h : 'today';
    render();
    setStatus('ok', t(S.online ? 'msg.saved' : 'msg.savedLocal'));
    if (isNew) toast(t('msg.welcomeNew', { name: displayName() }));
  }

  /* ---------- render ---------- */
  function render() {
    if (!S.doc) return;
    const initial = displayName().trim().charAt(0).toUpperCase() || '?';
    $('#avatar').textContent = initial;
    $('#userName').textContent = displayName();
    const NAV = [['today', 'sun', 'nav.today'], ['database', 'db', 'nav.database'], ['ward', 'beads', 'nav.ward'], ['report', 'chart', 'nav.report'], ['pages', 'note', 'nav.pages'], ['break', 'coffee', 'nav.break']];
    NAV.forEach(([r, ic, key]) => {
      const side = document.querySelector('.nav-item[data-nav="' + r + '"]');
      if (side) side.innerHTML = ico(ic) + '<span>' + esc(t(key)) + '</span>';
      const tab = document.querySelector('.tab[data-nav="' + r + '"]');
      if (tab) tab.innerHTML = ico(ic) + '<span>' + esc(t(key)) + '</span>';
    });
    const more = document.getElementById('tabMenu');
    if (more) more.innerHTML = ico('more') + '<span>' + esc(t('nav.more')) + '</span>';
    const sub = document.querySelector('.user-meta small');
    if (sub) sub.textContent = t('set.title');
    document.querySelectorAll('[data-nav]').forEach(b => {
      const on = b.dataset.nav === S.route;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    const view = $('#view');
    view.innerHTML = S.route === 'today' ? todayView()
      : S.route === 'database' ? dbView()
      : S.route === 'report' ? reportView()
      : S.route === 'pages' ? pagesView()
      : S.route === 'ward' ? wardView()
      : breakView();
    if (S.route === 'break') startTimerTick();
    if (S.route === 'today') startClock();
    if (S.route === 'ward') Ward.render();
  }

  function wardView() {
    const tabs = [['morning', 'wd.tab.morning'], ['evening', 'wd.tab.evening'], ['quran', 'wd.tab.quran'], ['dhikr', 'wd.tab.dhikr']];
    return `<div class="view-head">
      <div><h1>${esc(t('wd.title'))}</h1><p class="sub">${esc(t('wd.sub'))}</p></div>
    </div>
    <div class="ward-tabs ward-tabs-page" role="tablist">
      ${tabs.map(([k, key]) => `<button type="button" class="ward-tab${Ward.tab === k ? ' on' : ''}" data-tab="${k}" role="tab" aria-selected="${Ward.tab === k ? 'true' : 'false'}">${esc(t(key))}</button>`).join('')}
    </div>
    <div class="ward-body-page" id="wardBody"></div>`;
  }

  const priPill = p => `<span class="pill ${p === 'High' ? 'high' : p === 'Medium' ? 'med' : 'low'}">${esc(p)}</span>`;
  const fmtDay = iso => {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return '';
    return d.toLocaleDateString(I18N.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'short' });
  };
  const optList = (arr, cur) => arr.map(v => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(v)}</option>`).join('');

  function taskRow(x) {
    const done = x.status === 'Done';
    const late = x.due && x.due < todayISO() && !done;
    const moved = S.lastMoved === x.id ? ' just-moved' : '';
    return `<div class="task p-${esc(x.pri)} ${done ? 'is-done' : ''}${moved}" data-task="${esc(x.id)}">
      <input class="check" type="checkbox" data-check="${esc(x.id)}" ${done ? 'checked' : ''} aria-label="${esc(x.title)}">
      <span class="title">${esc(x.title)}</span>
      <span class="meta">${x.repeat && x.repeat !== 'none' ? `<span class="pill rep" title="${esc(t('rep.' + x.repeat))}">↻ ${esc(t('rep.' + x.repeat))}</span>` : ''}${priPill(x.pri)}<span class="cat">${esc(x.cat)}</span>${x.due ? `<span class="due ${late ? 'late' : ''}">${esc(fmtDay(x.due))}${x.at ? ' · ' + esc(x.at) : ''}</span>` : ''}</span>
      <span class="mover"><button type="button" class="icon-btn mv" data-move="up" data-id="${esc(x.id)}" aria-label="${esc(t('mv.up'))}">▲</button><button type="button" class="icon-btn mv" data-move="down" data-id="${esc(x.id)}" aria-label="${esc(t('mv.down'))}">▼</button></span>
      <button type="button" class="icon-btn del" data-del="${esc(x.id)}" aria-label="${esc(t('pg.delete'))}">${ico('trash')}</button>
    </div>`;
  }

  function addForm() {
    return `<form class="add-form" id="addForm" autocomplete="off">
      <input type="text" name="title" placeholder="${esc(t('form.ph'))}" maxlength="200" required aria-label="${esc(t('form.ph'))}">
      <select name="pri" aria-label="${esc(t('form.pri'))}">${optList(PRI, 'Medium')}</select>
      <select name="cat" aria-label="${esc(t('form.cat'))}">${optList(CAT, 'Work')}</select>
      <input type="date" name="due" value="${todayISO()}" aria-label="${esc(t('form.due'))}">
      <input type="time" name="at" aria-label="${esc(t('form.at'))}" value="">
      <select name="repeat" aria-label="${esc(t('form.repeat'))}">${REPEAT.map(r => `<option value="${r}">${esc(t('rep.' + r))}</option>`).join('')}</select>
      <button class="btn primary" type="submit">+ ${esc(t('form.add'))}</button>
      <span class="qa-hint" id="qaHint" aria-live="polite"></span>
    </form>`;
  }

  const heroClockText = () => new Date().toLocaleTimeString(I18N.lang === 'ar' ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
  let clockTimer = null;
  function startClock() {
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(() => {
      const el = document.getElementById('heroClock');
      if (!el) { clearInterval(clockTimer); clockTimer = null; return; }
      el.textContent = heroClockText();
    }, 20000);
  }

  function todayView() {
    const tdy = todayISO();
    const open = S.doc.tasks.filter(x => x.status !== 'Done');
    const overdue = open.filter(x => x.due && x.due < tdy);
    const today = open.filter(x => !x.due || x.due === tdy);
    const later = open.filter(x => x.due && x.due > tdy);
    const done = S.doc.tasks.filter(x => x.status === 'Done' && (!x.due || x.due <= tdy));
    const total = open.length + done.length;
    const pct = total ? Math.round(done.length / total * 100) : 0;
    const hr = new Date().getHours();
    const greet = hr < 12 ? t('greet.morning') : hr < 18 ? t('greet.afternoon') : t('greet.evening');
    const sub = total === 0 ? t('hero.fresh') : open.length === 0 ? t('hero.alldone') : t('hero.remaining', { n: open.length });
    const sortP = (a, b) => ((a.order ?? 0) - (b.order ?? 0)) || PRI.indexOf(a.pri) - PRI.indexOf(b.pri) || String(a.due).localeCompare(String(b.due));
    const group = (label, list) => list.length
      ? `<div class="section-label">${esc(label)}<span class="count">${list.length}</span></div><div class="task-list">${list.sort(sortP).map(taskRow).join('')}</div>`
      : '';
    return `<div class="hero">
        <div>
          <h2>${esc(greet)}, ${esc(displayName())}</h2>
          <p class="hero-line"><b id="heroClock" class="hero-clock">${esc(heroClockText())}</b> · ${esc(new Date().toLocaleDateString(I18N.lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))} · ${esc(sub)}</p>
          <div class="hero-stats">
            <span class="hero-stat"><b>${open.length}</b><span>${esc(t('hero.streak'))}</span></span>
            <span class="hero-stat"><b>${done.length}</b><span>${esc(t('hero.done'))}</span></span>
            <span class="hero-stat"><b>${total}</b><span>${esc(t('hero.tasks'))}</span></span>
          </div>
        </div>
        <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
      </div>
      ${addForm()}
      ${splitPanel()}
      ${group(t('grp.overdue'), overdue)}
      ${group(t('grp.today'), today)}
      ${group(t('grp.later'), later)}
      ${group(t('grp.done'), done)}
      ${total === 0 ? `<div class="empty"><div class="big">✨</div><b>${esc(t('empty.title'))}</b>${esc(t('empty.today'))}</div>` : ''}`;
  }

  /* ---------- report: what slipped ---------- */
  const D = iso => new Date(iso + 'T00:00:00');
  const dayGap = (a, b) => Math.round((D(a) - D(b)) / 86400000);
  const shortDay = iso => D(iso).toLocaleDateString(I18N.lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'short' });

  function reportView() {
    const tdy = todayISO();
    const start = addDays(-13);
    const tasks = S.doc.tasks;
    const isDone = x => x.status === 'Done';
    const planned = tasks.filter(x => x.due && x.due >= start && x.due <= tdy);
    const finished = planned.filter(isDone);
    const pct = planned.length ? Math.round(finished.length / planned.length * 100) : 0;
    const slipped = tasks.filter(x => !isDone(x) && x.due && x.due < tdy)
      .sort((a, b) => String(a.due).localeCompare(String(b.due)) || PRI.indexOf(a.pri) - PRI.indexOf(b.pri));

    /* day by day */
    const cols = [];
    for (let i = 13; i >= 0; i--) {
      const d = addDays(-i);
      const p = tasks.filter(x => x.due === d).length;
      const f = tasks.filter(x => x.due === d && isDone(x)).length;
      cols.push({ d, p, f });
    }
    const maxP = Math.max(1, ...cols.map(c => c.p));
    const narrow = window.innerWidth <= 820;
    const dayLabel = iso => narrow ? String(D(iso).getDate()) : shortDay(iso);

    /* this week against the week before */
    const rate = (from, to) => {
      const l = tasks.filter(x => x.due && x.due >= from && x.due <= to);
      const f = l.filter(isDone).length;
      return { n: l.length, f, pct: l.length ? Math.round(f / l.length * 100) : null };
    };
    const wk1 = rate(addDays(-6), tdy);
    const wk0 = rate(addDays(-13), addDays(-7));
    let trend = '';
    if (wk1.pct !== null && wk0.pct !== null) {
      const diff = wk1.pct - wk0.pct;
      trend = diff === 0 ? t('rp.flat')
        : diff > 0 ? t('rp.up', { n: diff }) : t('rp.down', { n: -diff });
    }

    /* where the tasks go */
    const cats = CAT.map(c => {
      const l = planned.filter(x => x.cat === c);
      const f = l.filter(isDone).length;
      return { c, n: l.length, f, pct: l.length ? Math.round(f / l.length * 100) : 0 };
    }).filter(c => c.n).sort((a, b) => b.n - a.n);
    const catMax = Math.max(1, ...cats.map(c => c.n));

    const chart = `<div class="rp-card">
      <h3>${esc(t('rp.chart'))}</h3>
      <p class="hint">${esc(t('rp.chartHint'))}</p>
      <div class="rp-chart">${cols.map(c => `<div class="rp-col" title="${esc(fmtDay(c.d) + ' · ' + c.f + '/' + c.p)}">
        <div class="rp-bars">
          <span class="rp-bar" style="height:${Math.round(c.p / maxP * 100)}%"></span>
          <span class="rp-bar f" style="height:${Math.round(c.f / maxP * 100)}%"></span>
        </div>
        <span class="rp-day${c.d === tdy ? ' now' : ''}">${esc(dayLabel(c.d))}</span>
      </div>`).join('')}</div>
      <div class="rp-legend"><span class="rp-key"><i></i>${esc(t('rp.plannedKey'))}</span><span class="rp-key f"><i></i>${esc(t('rp.doneKey'))}</span></div>
    </div>`;

    const catCard = cats.length ? `<div class="rp-card">
      <h3>${esc(t('rp.cats'))}</h3>
      <p class="hint">${esc(t('rp.catsHint'))}</p>
      <div class="rp-rows">${cats.map(c => `<div class="rp-row">
        <span class="nm">${esc(c.c)}</span>
        <span class="rp-track"><span class="rp-fill" style="width:${Math.round(c.n / catMax * 100)}%"></span></span>
        <span class="val">${c.f}/${c.n}</span>
      </div>`).join('')}</div>
    </div>` : '';

    const slipCard = `<div class="rp-card">
      <h3>${esc(t('rp.slipTitle'))}</h3>
      <p class="hint">${esc(slipped.length ? t('rp.slipHint', { n: slipped.length }) : t('rp.slipEmpty'))}</p>
      ${slipped.length ? `<div class="rp-slip">${slipped.slice(0, 8).map(x => {
        const late = Math.max(1, dayGap(tdy, x.due));
        return `<div class="rp-slip-row">
          <input class="check" type="checkbox" data-check="${esc(x.id)}" aria-label="${esc(x.title)}">
          <span class="t">${esc(x.title)}</span>
          <span class="pill ${x.pri === 'High' ? 'high' : x.pri === 'Medium' ? 'med' : 'low'}">${esc(x.pri)}</span>
          <span class="late">${esc(late === 1 ? t('rp.late1') : t('rp.late', { n: late }))}</span>
        </div>`;
      }).join('')}${slipped.length > 8 ? `<p class="hint" style="margin:2px 0 0">${esc(t('rp.more', { n: slipped.length - 8 }))}</p>` : ''}</div>` : ''}
    </div>`;

    return `<div class="view-head">
        <div><h1>${esc(t('rp.title'))}</h1><p class="sub">${esc(t('rp.sub'))}</p></div>
        <div class="head-actions"><button type="button" class="btn" data-nav="database">${esc(t('rp.openDb'))}</button></div>
      </div>
      <div class="rp-kpis">
        <div class="rp-kpi"><b>${planned.length}</b><span>${esc(t('rp.kPlanned'))}</span></div>
        <div class="rp-kpi"><b>${finished.length}</b><span>${esc(t('rp.kDone'))}</span></div>
        <div class="rp-kpi"><b>${pct}%</b><span>${esc(t('rp.kRate'))}</span>${trend ? `<div class="rp-trend ${wk1.pct >= wk0.pct ? 'up' : 'down'}">${esc(trend)}</div>` : ''}</div>
        <div class="rp-kpi${slipped.length ? ' warn' : ''}"><b>${slipped.length}</b><span>${esc(t('rp.kSlipped'))}</span></div>
      </div>
      ${planned.length ? chart : `<div class="rp-card"><h3>${esc(t('rp.chart'))}</h3><p class="hint" style="margin:0">${esc(t('rp.noData'))}</p></div>`}
      ${catCard}
      ${slipCard}`;
  }

  function dbView() {
    const f = S.filter;
    const q = f.q.trim().toLowerCase();
    const chips = ['All', ...CAT].map(c =>
      `<button type="button" class="chip" data-cat="${esc(c)}" aria-pressed="${f.cat === c}">${esc(c === 'All' ? t('db.all') : c)}</button>`).join('');
    return `<div class="view-head">
        <div><h1>${esc(t('db.title'))}</h1><p class="sub">${esc(t('db.sub', { n: S.doc.tasks.length }))}</p></div>
      </div>
      <div class="toolbar">
        <label class="search">${ico('search')}<input id="dbSearch" type="text" placeholder="${esc(t('db.search'))}" value="${esc(f.q)}" aria-label="${esc(t('db.search'))}"></label>
        <select id="dbStatus" aria-label="${esc(t('db.col.status'))}">
          <option value="All">${esc(t('db.col.status'))}: ${esc(t('db.all'))}</option>
          ${STATUS.map(s => `<option value="${esc(s)}"${f.status === s ? ' selected' : ''}>${esc(s)}</option>`).join('')}
        </select>
        <select id="dbSort" aria-label="sort">
          <option value="due"${f.sort === 'due' ? ' selected' : ''}>${esc(t('db.col.due'))}</option>
          <option value="pri"${f.sort === 'pri' ? ' selected' : ''}>${esc(t('db.col.pri'))}</option>
          <option value="status"${f.sort === 'status' ? ' selected' : ''}>${esc(t('db.col.status'))}</option>
          <option value="title"${f.sort === 'title' ? ' selected' : ''}>${esc(t('db.col.task'))}</option>
        </select>
      </div>
      <div class="toolbar" style="gap:6px">${chips}</div>
      ${addForm()}
      ${dbRows() === '' ? `<div class="empty"><div class="big">🗃️</div><b>${esc(t('empty.title'))}</b>${esc(t('empty.db'))}</div>` : `
      <div class="table-wrap"><table>
        <thead><tr>
          <th>${esc(t('db.col.task'))}</th><th>${esc(t('db.col.pri'))}</th><th>${esc(t('db.col.status'))}</th>
          <th>${esc(t('db.col.cat'))}</th><th>${esc(t('db.col.due'))}</th><th></th>
        </tr></thead>
        <tbody>${dbRows()}</tbody>
      </table></div>`}`;
  }

  function dbRows() {
    const f = S.filter;
    const q = f.q.trim().toLowerCase();
    let rows = S.doc.tasks.filter(x =>
      (f.cat === 'All' || x.cat === f.cat) &&
      (f.status === 'All' || x.status === f.status) &&
      (!q || x.title.toLowerCase().includes(q)));
    const cmp = {
      due: (a, b) => String(a.due || '9999').localeCompare(String(b.due || '9999')) || PRI.indexOf(a.pri) - PRI.indexOf(b.pri),
      pri: (a, b) => PRI.indexOf(a.pri) - PRI.indexOf(b.pri),
      title: (a, b) => a.title.localeCompare(b.title),
      status: (a, b) => STATUS.indexOf(a.status) - STATUS.indexOf(b.status)
    }[f.sort] || (() => 0);
    rows = rows.slice().sort(cmp);
    if (!rows.length) return '';
    return rows.map(x => `<tr data-row="${esc(x.id)}" class="${x.status === 'Done' ? 'row-done' : ''}">
          <td data-label="${esc(t('db.col.task'))}"><input type="text" data-edit="title" data-id="${esc(x.id)}" value="${esc(x.title)}" maxlength="200" aria-label="${esc(t('db.col.task'))}"></td>
          <td data-label="${esc(t('db.col.pri'))}"><select data-edit="pri" data-id="${esc(x.id)}" aria-label="${esc(t('db.col.pri'))}">${optList(PRI, x.pri)}</select></td>
          <td data-label="${esc(t('db.col.status'))}"><select data-edit="status" data-id="${esc(x.id)}" aria-label="${esc(t('db.col.status'))}">${optList(STATUS, x.status)}</select></td>
          <td data-label="${esc(t('db.col.cat'))}"><select data-edit="cat" data-id="${esc(x.id)}" aria-label="${esc(t('db.col.cat'))}">${optList(CAT, x.cat)}</select></td>
          <td data-label="${esc(t('db.col.due'))}"><input type="date" data-edit="due" data-id="${esc(x.id)}" value="${esc(x.due || '')}" aria-label="${esc(t('db.col.due'))}">
            <select data-edit="repeat" data-id="${esc(x.id)}" aria-label="${esc(t('form.repeat'))}">${REPEAT.map(r => `<option value="${r}"${x.repeat === r ? ' selected' : ''}>${esc(t('rep.' + r))}</option>`).join('')}</select></td>
          <td class="cell-actions"><button type="button" class="icon-btn" data-del="${esc(x.id)}" aria-label="${esc(t('pg.delete'))}">${ico('trash')}</button></td>
        </tr>`).join('');
  }

  function pagesView() {
    const pages = S.doc.pages;
    if (!S.pageId || !pages.some(p => p.id === S.pageId)) S.pageId = pages[0].id;
    const p = pages.find(x => x.id === S.pageId) || pages[0];
    const words = (p.body.trim().match(/\S+/g) || []).length;
    return `<div class="view-head">
        <div><h1>${esc(t('pg.title'))}</h1><p class="sub">${esc(t('pg.sub'))}</p></div>
        <div class="head-actions"><button type="button" class="btn" data-newpage>${esc(t('pg.new'))}</button></div>
      </div>
      <div class="pages-layout">
        <div class="page-list">${pages.map(x => `<button type="button" class="page-item ${x.id === p.id ? 'on' : ''}" data-page="${esc(x.id)}"><span>📄 ${esc(x.title || t('pg.untitled'))}</span></button>`).join('')}</div>
        <div class="page-editor">
          <input class="title" data-pg="title" value="${esc(p.title)}" maxlength="80" placeholder="${esc(t('pg.untitled'))}" aria-label="${esc(t('pg.untitled'))}">
          <textarea data-pg="body" placeholder="${esc(t('pg.ph'))}" aria-label="${esc(t('pg.ph'))}">${esc(p.body)}</textarea>
          <div class="page-foot">
            <span>${esc(t('pg.words', { n: words }))}</span>
            <button type="button" class="btn quiet" data-delpage>${ico('trash')} ${esc(t('pg.delete'))}</button>
          </div>
        </div>
      </div>`;
  }

  const clockText = () => {
    const l = Math.max(0, S.timer.left | 0);
    return String(Math.floor(l / 60)).padStart(2, '0') + ':' + String(l % 60).padStart(2, '0');
  };

  function breakView() {
    const pct = S.timer.total ? Math.round((1 - S.timer.left / S.timer.total) * 100) : 0;
    return `<div class="view-head"><div><h1>${esc(t('br.title'))}</h1><p class="sub">${esc(t('br.sub'))}</p></div></div>
      <div class="break-grid">
        <div class="panel">
          <h3>${esc(t('br.timer'))}</h3>
          <p class="panel-sub">${esc(t('br.timerSub'))}</p>
          <div class="timer">
            <div class="ring" id="timerRing" style="--p:${pct}"><b id="clock">${clockText()}</b></div>
            <div class="timer-actions">
              <button type="button" class="btn primary" data-t="toggle">${esc(S.timer.running ? t('br.pause') : t('br.start'))}</button>
              <button type="button" class="btn" data-t="1500">${esc(t('br.focus'))}</button>
              <button type="button" class="btn" data-t="300">${esc(t('br.rest'))}</button>
              <button class="btn quiet" data-t="reset">${esc(t('br.reset'))}</button>
            </div>
          </div>
        </div>
        <div class="panel">
          <h3>${esc(t('br.games'))}</h3>
          <p class="panel-sub">${esc(t('br.gamesSub'))}</p>
          <div class="game-stage">${Games.html()}</div>
        </div>
      </div>`;
  }

  let timerHandle = null;
  function startTimerTick() {
    clearInterval(timerHandle);
    timerHandle = setInterval(() => {
      if (!S.timer.running) return;
      S.timer.left = Math.max(0, Math.round((S.timer.end - Date.now()) / 1000));
      const el = $('#clock'); if (el) el.textContent = clockText();
      const ring = $('#timerRing');
      if (ring) ring.style.setProperty('--p', Math.round((1 - S.timer.left / S.timer.total) * 100));
      if (S.timer.left === 0) {
        S.timer.running = false;
        clearInterval(timerHandle);
        party();
        toast(t('br.done'));
        render();
      }
    }, 500);
  }

  /* ---------- settings ---------- */
  function settingRow(label, desc, control) {
    return `<div class="setting"><div><div class="label">${esc(label)}</div>${desc ? `<div class="desc">${esc(desc)}</div>` : ''}</div>${control}</div>`;
  }
  const seg = (act, opts, cur) => `<div class="seg">${opts.map(([v, l]) => `<button data-act="${act}" data-val="${v}" aria-pressed="${String(cur) === String(v)}">${esc(l)}</button>`).join('')}</div>`;

  function openMore() {
    const body = $('#moreBody');
    if (!body) return;
    const rows = [['pages', 'nav.pages', '📝'], ['break', 'nav.break', '🧠']];
    body.innerHTML = rows.map(([r, key, ic]) => `<button type="button" class="more-row" data-nav="${r}"><span>${ic}</span>${esc(t(key))}</button>`).join('')
      + `<button type="button" class="more-row" id="moreSettings"><span>⚙️</span>${esc(t('set.title'))}</button>`;
    const dlg = $('#moreSheet');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  function openSettings() {
    const p = Store.prefs.get() || {};
    const prefs = S.doc.prefs;
    const email = (Store.session.get() && Store.session.get().user && Store.session.get().user.email) || '';
    const body = $('#settingsBody');
    body.innerHTML =
      settingRow(t('set.theme'), t('set.themeDesc'), seg('theme', [['light', t('set.light')], ['dark', t('set.dark')], ['auto', t('set.auto')]], p.theme || 'auto')) +
      settingRow(t('set.lang'), t('set.langDesc'), seg('lang', [['ar', 'العربية'], ['en', 'English']], I18N.lang)) +
      settingRow(t('set.voice'), t('set.voiceDesc'), `<button class="switch" role="switch" data-act="voice" aria-checked="${prefs.voice !== false}"></button>`) +
      settingRow(t('set.reminders'), t('set.remindersDesc'), `<button class="switch" role="switch" data-act="reminders" aria-checked="false" id="remSwitch"></button>`) +
      settingRow(t('set.praise'), t('set.praiseDesc'), seg('praise', [['m', t('set.m')], ['f', t('set.f')]], prefs.praise || 'm')) +
      settingRow(t('set.sound'), t('set.soundDesc'), `<button class="switch" role="switch" data-act="sound" aria-checked="${prefs.sound !== false}"></button>`) +
      settingRow(t('wd.title'), t('wd.settingDesc'), `<button type="button" class="btn" data-act="ward">${esc(t('wd.open'))}</button>`) +
      settingRow(t('set.version'), t('set.versionDesc', { v: BUILD }), `<button type="button" class="btn" data-act="checkupd">${esc(t('set.check'))}</button>`) +
      settingRow(t('set.account'), email, `<button class="btn" data-act="signout">${esc(t('a.signOut'))}</button>`) +
      settingRow(t('set.export'), t('set.exportDesc'), `<button class="btn" data-act="export">⬇︎</button>`) +
      settingRow(t('set.xlsx'), t('set.xlsxDesc'), `<button class="btn" data-act="xlsx">📊 ${esc(t('set.xlsxBtn'))}</button>`) +
      settingRow(t('set.import'), t('set.importDesc'), `<button class="btn" data-act="import">⬆︎</button>`) +
      settingRow(t('set.delete'), t('set.deleteDesc'), `<button class="btn danger" data-act="delete">${ico('trash')}</button>`) +
      settingRow(t('set.about'), '', `<span class="muted" style="font-size:12px">${esc(t('set.aboutDesc', { v: (window.DAYDESK_CONFIG.VERSION || '2.0.0'), mode: S.online ? t('mode.cloud') : t('mode.local') }))}</span>`) +
      `<input type="file" id="importFile" accept="application/json,.json" hidden>`;
    Notify.status().then(st => {
      const sw = document.getElementById('remSwitch');
      if (!sw) return;
      sw.setAttribute('aria-checked', st === 'on' ? 'true' : 'false');
      sw.dataset.state = st;
      if (st === 'unsupported' || st === 'blocked') sw.disabled = true;
    });
    const dlg = $('#settings');
    dlg.style.display = '';
    if (dlg.open) return;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  /* ---------- daily tasks: one task that resets each day ---------- */
  const localDay = ts => {
    const d = new Date(ts);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  /* A repeating task is one task, not a new copy each day. When its day is over it
     comes back unchecked, and the completion figure counts it once. */
  /* the day a repeating task starts counting again */
  function periodStart(repeat) {
    const d = new Date();
    if (repeat === 'weekly') { const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow); }
    else if (repeat === 'monthly') { d.setDate(1); }
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function resetDailyTasks() {
    const tdy = todayISO();
    let changed = false;
    const seen = {};
    const keep = [];
    (S.doc.tasks || []).forEach(x => {
      const rep = x.repeat && x.repeat !== 'none';
      if (rep && x.status === 'Done') {
        const doneOn = x.doneOn || (x.doneAt ? localDay(x.doneAt) : '');
        if (!doneOn || doneOn < periodStart(x.repeat)) { x.status = 'To do'; delete x.doneAt; delete x.doneOn; changed = true; }
      }
      if (rep) {
        const key = String(x.title || '').trim().toLowerCase();
        if (seen[key]) { changed = true; return; }   /* collapse copies left by older builds */
        seen[key] = 1;
      }
      keep.push(x);
    });
    if (keep.length !== (S.doc.tasks || []).length) S.doc.tasks = keep;
    /* a stable manual order for every task, seeded from the current array order */
    (S.doc.tasks || []).forEach((x, i) => { if (typeof x.order !== 'number') { x.order = -i; changed = true; } });
    if (changed) touch();
    return changed;
  }

  /* ---------- actions ---------- */
  function findTask(id) { return S.doc.tasks.find(x => x.id === id); }

  function addTask(f) {
    const raw = String(f.title || '').trim();
    if (!raw) return;
    const parsed = QuickAdd.parse(raw);
    const title = (parsed.title || raw).trim();
    const due = parsed.due || f.due || '';
    const at = parsed.at || f.at || '';
    S.doc.tasks.unshift({
      id: uid(), title: title.slice(0, 200),
      pri: PRI.includes(f.pri) ? f.pri : 'Medium',
      cat: CAT.includes(f.cat) ? f.cat : 'Work',
      status: 'To do', due, at, repeat: REPEAT.includes(f.repeat) ? f.repeat : 'none', created: Date.now()
    });
    touch(); render();
    if (at && Notify.supported() && Notification.permission === 'default') {
      toast(t('rm.askHint'));
    }
    syncReminders();
  }

  function nextDue(iso, rule) {
    const d = new Date((iso || todayISO()) + 'T00:00:00');
    if (isNaN(d)) return todayISO();
    const step = () => {
      if (rule === 'daily') d.setDate(d.getDate() + 1);
      else if (rule === 'weekly') d.setDate(d.getDate() + 7);
      else if (rule === 'monthly') d.setMonth(d.getMonth() + 1);
    };
    step();
    const today = new Date(todayISO() + 'T00:00:00');
    let guard = 0;
    while (d < today && guard++ < 400) step();   /* a missed one lands on the next future date, never a pile */
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /* ---------- move a task up or down by hand ---------- */
  function moveTask(id, dir) {
    const list = (S.doc.tasks || []).slice().sort((a, b) => ((a.order ?? 0) - (b.order ?? 0)));
    const x = list.find(t => t.id === id);
    if (!x) return;
    const same = t => (t.status === 'Done') === (x.status === 'Done');
    const peers = list.filter(same);
    const i = peers.indexOf(x);
    const j = dir === 'up' ? i - 1 : i + 1;
    if (j < 0 || j >= peers.length) return;
    const other = peers[j];
    const a1 = x.order ?? 0, b1 = other.order ?? 0;
    x.order = b1; other.order = a1;
    if (a1 === b1) { x.order = b1 - 1; other.order = a1 + 1; }
    S.lastMoved = x.id;
    touch();
    render();
    setTimeout(() => { if (S.lastMoved === x.id) S.lastMoved = null; }, 700);
  }

  /* ---------- one box: free speech in, separate tasks out ---------- */
  const LEAD_WORDS = ['عندي', 'عندى', 'معايا', 'لازم', 'محتاج', 'محتاجة', 'عايز', 'عاوز', 'مطلوب مني', 'i have', 'i need to', 'i need', 'i must', 'need to', 'must', 'gotta'];
  const JOIN_WORDS = ['ثم', 'بعدين', 'وبعدها', 'بعدها', 'كمان', 'أيضا', 'ايضا', 'then', 'also'];

  /* drops the joining word and the "I have / I need" opener from the front of a clause */
  function stripLead(input) {
    let s = String(input || '').trim();
    for (let guard = 0; guard < 8; guard++) {
      const before = s;
      s = s.replace(/^[-•*\d.)\s]+/, '');
      /* "وعندي" — the و glued to the word after it */
      if (/^و[\u0600-\u06FF]/.test(s) && LEAD_WORDS.some(w => s.slice(1).toLowerCase().startsWith(w))) s = s.slice(1);
      s = s.replace(/^(?:و|and)\s+/i, '');
      JOIN_WORDS.forEach(w => {
        const re = new RegExp('^' + w + '(?:\\s+|$)', 'i');
        if (re.test(s)) s = s.replace(re, '');
      });
      LEAD_WORDS.forEach(w => {
        const re = new RegExp('^' + w + '(?:\\s+|$)', 'i');
        if (re.test(s)) s = s.replace(re, '');
      });
      s = s.trim();
      if (s === before) break;
    }
    return s.trim();
  }

  function cleanClause(raw) { return stripLead(raw); }

  /* splits on sentence separators and the joining words, never merging two clauses */
  function splitClauses(text) {
    const parts = String(text || '')
      .replace(/\r/g, '\n')
      .split(/\n+/)
      .flatMap(line => line.split(/(?:[,،.;؛!?]+|\s+(?:ثم|بعدين|وبعدها|بعدها|كمان|أيضا|ايضا|then|also)\s+|\s+(?:و)\s+)/giu))
      .map(x => x.trim())
      .filter(Boolean);
    const out = [];
    parts.forEach(raw => {
      const cleaned = cleanClause(raw);
      if (!cleaned) { if (raw.trim()) out.push(raw.trim()); return; }
      out.push(cleaned);
    });
    return out;
  }

  /* the local splitter is the fallback: it always works, even with no network */
  function splitLocal(text) {
    const clauses = splitClauses(text);
    const out = [];
    clauses.forEach(clause => {
      const parsed = QuickAdd.parse(clause);
      const parsedTitle = String(parsed.title || '').trim();
      const title = (parsedTitle || clause).trim().slice(0, 200);
      if (!title) return;
      out.push({ title, time: parsedTitle ? (parsed.at || null) : null, duration_minutes: null, due: parsedTitle ? (parsed.due || '') : '' });
    });
    return out;
  }

  async function splitAI(text) {
    const cfg = window.DAYDESK_CONFIG || {};
    const base = cfg.SUPABASE_URL;
    if (!base || !Store.cloud) return { error: 'offline' };
    const tok = (Store.session.get() || {}).access || cfg.SUPABASE_ANON_KEY;
    const ctrl = new AbortController();
    const timer = setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 9000);
    try {
      const r = await fetch(base + '/functions/v1/parse-tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok, apikey: cfg.SUPABASE_ANON_KEY },
        body: JSON.stringify({ text }),
        signal: ctrl.signal
      });
      if (!r.ok) {
        let why = 'fail';
        try { const j0 = await r.json(); if (j0 && j0.error) why = j0.error; } catch (e) {}
        return { error: why };
      }
      const j = await r.json();
      if (!j || !Array.isArray(j.tasks) || !j.tasks.length) return { error: 'empty' };
      return { tasks: j.tasks
        .filter(x => x && typeof x.title === 'string' && x.title.trim())
        .map(x => ({ title: x.title.trim().slice(0, 200), time: x.time || null, duration_minutes: x.duration_minutes || null, due: '' })) };
    } catch (e) { return { error: 'offline' }; }
    finally { clearTimeout(timer); }
  }

  function writeTasks(list) {
    if (!list || !list.length) return 0;
    let base = Math.min(0, ...(S.doc.tasks || []).map(x => x.order ?? 0));
    list.forEach(it => {
      S.doc.tasks.push({
        id: uid(), title: it.title.slice(0, 200), pri: 'Medium', cat: 'Work', status: 'To do',
        due: it.due || todayISO(), at: it.time || '', repeat: 'none',
        created: Date.now(), order: base--
      });
    });
    S.splitText = '';
    touch(); render();
    return list.length;
  }

  async function splitAdd(text) {
    const btn = document.querySelector('[data-split="go"]');
    if (btn) { btn.disabled = true; btn.textContent = t('split.working'); }
    let res = null;
    try { res = await splitAI(text); } catch (e) { res = { error: 'offline' }; }
    const usedAI = Boolean(res && res.tasks && res.tasks.length);
    const list = usedAI ? res.tasks : splitLocal(text);
    if (btn) { btn.disabled = false; btn.textContent = t('split.go'); }
    const n = writeTasks(list);
    if (!n) { toast(t('split.empty')); return 0; }
    if (usedAI) toast(t('split.added', { n: n }));
    else if (res && res.error === 'no_key') toast(t('split.addedNoKey', { n: n }));
    else toast(t('split.addedLocal', { n: n }));
    return n;
  }

  function splitPanel() {
    return `<div class="split-box">
      <div class="split-head">${esc(t('split.title'))}</div>
      <textarea id="splitInput" rows="3" placeholder="${esc(t('split.ph'))}"></textarea>
      <div class="plan-actions"><button type="button" class="btn primary" data-split="go">${esc(t('split.go'))}</button></div>
      <p class="hint" style="margin:8px 0 0">${esc(t('split.hint'))}</p>
    </div>`;
  }

  function toggleTask(id, done) {
    const x = findTask(id);
    if (!x) return;
    x.status = done ? 'Done' : 'To do';
    if (done) {
      x.doneAt = Date.now();
      if (x.repeat && x.repeat !== 'none') {
        x.doneOn = todayISO();                    /* one task, done for today only */
        toast(t('rep.tomorrow'));
      }
    } else { delete x.doneAt; delete x.doneOn; }
    touch();
    if (done) { playDoneSound(); party(); praise(true); }
    syncReminders();
    render();
  }

  function deleteTask(id) {
    S.doc.tasks = S.doc.tasks.filter(x => x.id !== id);
    touch(); render();
  }

  const syncReminders = debounce(() => { if (S.doc) Notify.sync(S.doc); }, 1200);

  function exportData() {
    const blob = new Blob([JSON.stringify(S.doc, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'daydesk-' + String(S.name).toLowerCase().replace(/[^a-z0-9._-]+/g, '-') + '-' + todayISO() + '.json';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  const stamp = ms => {
    const d = new Date(ms);
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes());
  };

  function exportXlsx() {
    const ar = I18N.lang === 'ar';
    const H = k => ({ h: t(k) });
    const yes = ar ? 'تم' : 'Yes', no = ar ? 'لسه' : 'No';
    const tasks = S.doc.tasks.slice().sort((a, b) =>
      String(a.due || '9999').localeCompare(String(b.due || '9999')) || String(a.title).localeCompare(String(b.title)));

    const rows = [[H('xl.c.task'), H('xl.c.list'), H('xl.c.pri'), H('xl.c.date'), H('xl.c.time'),
      H('xl.c.repeat'), H('xl.c.done'), H('xl.c.completed')]];
    tasks.forEach(x => rows.push([
      x.title || '',
      x.cat || '',
      x.pri || '',
      x.due ? { d: x.due } : '',
      x.at ? { t: x.at } : '',
      t('rep.' + (x.repeat || 'none')),
      x.status === 'Done' ? yes : no,
      (x.status === 'Done' && x.doneAt) ? { dt: stamp(x.doneAt) } : ''
    ]));

    /* second sheet: the same 14-day numbers the report view shows */
    const tdy = todayISO(), start = addDays(-13);
    const isDone = x => x.status === 'Done';
    const win = tasks.filter(x => x.due && x.due >= start && x.due <= tdy);
    const fin = win.filter(isDone);
    const rep = [[H('xl.r.day'), H('xl.r.planned'), H('xl.r.done')]];
    for (let i = 13; i >= 0; i--) {
      const d = addDays(-i);
      const day = tasks.filter(x => x.due === d);
      rep.push([{ d }, day.length, day.filter(isDone).length]);
    }
    rep.push([]);
    rep.push([H('xl.r.total'), win.length, fin.length]);
    rep.push([H('xl.r.rate'), (win.length ? Math.round(fin.length / win.length * 100) : 0) + '%', '']);
    rep.push([H('xl.r.slipped'), tasks.filter(x => !isDone(x) && x.due && x.due < tdy).length, '']);
    rep.push([]);
    rep.push([H('xl.r.list'), H('xl.r.planned'), H('xl.r.done')]);
    CAT.forEach(c => {
      const l = win.filter(x => x.cat === c);
      if (l.length) rep.push([c, l.length, l.filter(isDone).length]);
    });

    const blob = XL.book([
      { name: ar ? 'المهام' : 'Tasks', rtl: ar, freeze: true, cols: [44, 14, 11, 12, 9, 14, 9, 18], rows },
      { name: ar ? 'التقرير' : 'Report', rtl: ar, freeze: true, cols: [30, 18, 18], rows: rep }
    ]);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'daydesk-' + String(S.name || 'desk').toLowerCase().replace(/[^a-z0-9._-]+/g, '-') + '-' + todayISO() + '.xlsx';
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(t('xl.done'));
  }

  function importData(file) {
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const obj = JSON.parse(String(rd.result));
        if (obj && obj.enc) { toast(t('msg.importErr')); return; }
        S.doc = normalize(obj);
        S.pageId = S.doc.pages[0].id;
        touch(); render();
        toast(t('msg.imported'));
      } catch { toast(t('msg.importErr')); }
    };
    rd.readAsText(file);
  }

  async function deleteDesk(btn) {
    if (btn.dataset.arm !== '1') { btn.dataset.arm = '1'; btn.textContent = t('msg.confirmDelete'); return; }
    await Store.deleteDesk(Store.norm(S.name));
    S.doc = normalize(blankDoc());
    S.pageId = S.doc.pages[0].id;
    touch(); render();
    toast(t('msg.deleted'));
  }

  /* ---------- events ---------- */
  document.addEventListener('click', async e => {
    const btn = e.target.closest('button, [data-nav]');
    if (!btn) return;
    const d = btn.dataset;

    if (btn.id === 'settingsClose') { e.preventDefault(); closeSheet($('#settings')); return; }
    if (btn.id === 'updateBtn') { e.preventDefault(); applyUpdate(); return; }
    if (btn.id === 'wardHandle' || d.ward !== undefined) { e.preventDefault(); openWard(); return; }
    if (btn.id === 'wardClose') { e.preventDefault(); closeWard(); return; }
    if (btn.id === 'dhikrDismiss') { e.preventDefault(); $('#dhikrBar').hidden = true; return; }
    if (d.tab) { e.preventDefault(); Ward.setTab(d.tab); return; }
    if (d.count) {
      e.preventDefault();
      const w = Ward.ward();
      const part = Ward.tab === 'evening' ? 'evening' : 'morning';
      const id = d.count;
      const item = Ward.data.adhkar.find(a => String(a.id) === String(id));
      const cur = Number(w.adhkar[part][id] || 0);
      const target = item ? item.repeat : 1;
      if (cur < target) {
        w.adhkar[part][id] = cur + 1;
        touch();
        if (w.adhkar[part][id] >= target) praise();
      } else {
        w.adhkar[part][id] = 0;
        touch();
      }
      Ward.render();
      return;
    }
    if (d.warddone !== undefined) {
      e.preventDefault();
      const w = Ward.ward();
      const goal = Number(w.quran.goal) || 10;
      w.quran.days[todayISO()] = (Number(w.quran.days[todayISO()]) || 0) + goal;
      w.quran.ayah = Math.max(1, Number(w.quran.ayah) + goal);
      w.quran.page = Ward.pageOfAyah(w.quran.ayah);
      const nextS = Ward.meta && Ward.meta.surahs.find(x => w.quran.ayah >= x.startAyah && w.quran.ayah < x.startAyah + x.count);
      if (nextS) w.quran.surah = nextS.n;
      touch(); party(); praise();
      if (Ward.view === 'mushaf') loadMushaf(w.quran.page); else Ward.render();
      return;
    }
    if (d.mushaf !== undefined || d.loadquran !== undefined) {
      e.preventDefault();
      loadMushaf();
      return;
    }
    if (d.page !== undefined) { e.preventDefault(); loadMushaf(Number(d.page)); return; }
    if (d.mushafretry !== undefined) { e.preventDefault(); loadMushaf(Ward.page); return; }
    if (d.mushafback !== undefined) { e.preventDefault(); Ward.closeMushaf(); return; }
    if (d.font) {
      e.preventDefault();
      const cur = Number((Store.prefs.get() || {}).wardFont) || 26;
      const next = Math.min(40, Math.max(18, cur + Number(d.font) * 2));
      const pr = Store.prefs.get() || {}; pr.wardFont = next; Store.prefs.set(pr);
      Ward.setFont(next);
      if (Ward.view === 'mushaf') loadMushaf(Ward.page); else Ward.render();
      return;
    }
    if (d.dhikrnow !== undefined) { e.preventDefault(); checkDhikr(true); return; }
    if (d.notif !== undefined) {
      e.preventDefault();
      try { const r = await Notification.requestPermission(); toast(r === 'granted' ? t('wd.notifOn') : t('wd.saved')); } catch {}
      Ward.render();
      return;
    }
    if (btn.id === 'updateDismiss') { e.preventDefault(); $('#updateBar').hidden = true; return; }
    if (d.nav) { e.preventDefault(); closeSheet($('#moreSheet')); if (S.doc) go(d.nav); return; }
    if (btn.id === 'moreSettings') { e.preventDefault(); closeSheet($('#moreSheet')); openSettings(); return; }
    if (btn.id === 'userChip') { e.preventDefault(); openSettings(); return; }
    if (btn.id === 'tabMenu') { e.preventDefault(); openMore(); return; }
    if (btn.id === 'moreClose') { e.preventDefault(); closeSheet($('#moreSheet')); return; }
    if (btn.id === 'moreSheet') { if (e.target === btn) closeSheet(btn); return; }
    if (btn.id === 'themeBtn') { cycleTheme(); return; }
    if (btn.id === 'langBtn') {
      e.preventDefault();
      const pp = Store.prefs.get() || {};
      pp.lang = I18N.lang === 'ar' ? 'en' : 'ar';
      Store.prefs.set(pp); I18N.set(pp.lang); applyPrefs();
      location.reload();
      return;
    }
    if (d.reveal) {
      const inp = document.getElementById(d.reveal);
      if (inp) {
        const show = inp.type === 'password';
        inp.type = show ? 'text' : 'password';
        btn.setAttribute('aria-pressed', show ? 'true' : 'false');
        btn.setAttribute('aria-label', show ? t('a2.hide') : t('a2.show'));
        btn.innerHTML = ico(show ? 'eyeOff' : 'eye');
        inp.focus();
      }
      return;
    }
    if (d.auth) {
      if (d.auth === 'signout') { await Store.signOut(); S.doc = null; S.name = null; showWelcome('signin'); }
      else showWelcome(d.auth === 'signup' ? 'signup' : d.auth === 'reset' ? 'reset' : 'signin');
      return;
    }
    if (!S.doc) return;

    if (S.route === 'break' && (d.g || d.l !== undefined || d.m !== undefined || d.s !== undefined)) {
      if (Games.click(d)) { render(); return; }
    }
    if (d.split) {
      e.preventDefault();
      const ta = document.getElementById('splitInput');
      const text = ta ? ta.value : '';
      if (!String(text).trim()) { toast(t('split.empty')); return; }
      await splitAdd(text);
      return;
    }
    if (d.move) {
      e.preventDefault();
      moveTask(btn.dataset.id, d.move);
      return;
    }
    if (d.check !== undefined) return;
    if (d.del) {
      if (btn.dataset.arm !== '1') { btn.dataset.arm = '1'; btn.textContent = 'Sure?'; return; }
      deleteTask(d.del); return;
    }
    if (d.cat) { S.filter.cat = d.cat; render(); return; }
    if (d.page) { S.pageId = d.page; render(); return; }
    if (d.newpage !== undefined) {
      const id = 'p-' + uid();
      S.doc.pages.push({ id, title: t('pg.untitled'), body: '', updated: Date.now() });
      S.pageId = id; touch(); render();
      const ti = document.querySelector('.page-editor input.title'); if (ti) { ti.focus(); ti.select(); }
      return;
    }
    if (d.delpage !== undefined) {
      if (btn.dataset.arm !== '1') { btn.dataset.arm = '1'; btn.textContent = t('pg.confirm'); return; }
      if (S.doc.pages.length < 2) { toast(t('pg.delete')); return; }
      S.doc.pages = S.doc.pages.filter(x => x.id !== S.pageId);
      S.pageId = S.doc.pages[0].id; touch(); render(); return;
    }
    if (d.t) {
      const T = S.timer;
      if (d.t === 'toggle') {
        if (T.running) { T.left = Math.max(0, Math.round((T.end - Date.now()) / 1000)); T.running = false; }
        else { T.end = Date.now() + T.left * 1000; T.running = true; }
      } else if (d.t === 'reset') { T.running = false; T.left = T.total; }
      else { T.total = +d.t; T.left = +d.t; T.running = false; }
      render(); return;
    }
    if (d.act) { await settingsAction(d.act, d.val, btn); return; }
  });

  (function bindSheetCleanup() {
    const dlg = $('#settings');
    if (!dlg) return;
    dlg.addEventListener('cancel', () => setTimeout(() => { if (!dlg.open) dlg.removeAttribute('open'); }, 0));
    dlg.addEventListener('click', e => { if (e.target === dlg) closeSheet(dlg); });   /* tap outside the sheet */
  })();

  function loadMushaf(page) {
    /* the mushaf opens one page at a time; Ward owns the loading, progress,
       timeout and retry states so a slow connection can never leave it hanging */
    return Ward.openMushaf(page);
  }

  document.addEventListener('click', e => {
    const ay = e.target.closest && e.target.closest('.ayah');
    if (!ay || !S.doc) return;
    e.preventDefault();
    const w = Ward.ward();
    w.quran.ayah = Number(ay.dataset.ayah) || 1;
    if (ay.dataset.s) w.quran.surah = Number(ay.dataset.s) || w.quran.surah;
    w.quran.page = Ward.page;
    touch();
    document.querySelectorAll('.ayah.here').forEach(x => x.classList.remove('here'));
    ay.classList.add('here');
    toast(t('wd.hereSet', { n: w.quran.ayah }));
  });

  async function settingsAction(act, val, btn) {
    const prefs = Store.prefs.get() || {};
    if (act === 'theme') { prefs.theme = val; Store.prefs.set(prefs); applyPrefs(); openSettings(); return; }
    if (act === 'lang') {
      prefs.lang = val; Store.prefs.set(prefs);
      I18N.set(val); applyPrefs();
      openSettings(); render();
      return;
    }
    if (act === 'voice') { S.doc.prefs.voice = !(S.doc.prefs.voice !== false); touch(); openSettings(); return; }
    if (act === 'sound') {
      S.doc.prefs.sound = !(S.doc.prefs.sound !== false);
      touch();
      if (S.doc.prefs.sound !== false) playDoneSound();
      openSettings();
      return;
    }
    if (act === 'praise') { S.doc.prefs.praise = val; touch(); openSettings(); return; }
    if (act === 'signout') {
      closeSheet($('#settings'));
      await Store.signOut();
      S.doc = null; S.name = null;
      showWelcome('signin');
      return;
    }
    if (act === 'reminders') {
      const st = await Notify.status();
      if (st === 'on') { await Notify.disable(); toast(t('rm.off')); }
      else if (st === 'unsupported') { toast(t('rm.unsupported')); }
      else if (st === 'blocked') { toast(t('rm.blocked')); }
      else {
        const r = await Notify.enable();
        toast(r.ok ? t('rm.on') : (r.reason === 'denied' ? t('rm.blocked') : t('rm.failed')));
        if (r.ok) syncReminders();
      }
      openSettings();
      return;
    }
    if (act === 'export') { exportData(); return; }
    if (act === 'xlsx') { exportXlsx(); return; }
    if (act === 'checkupd') { await checkForUpdate(true); return; }
    if (act === 'ward') { closeSheet($('#settings')); openWard('dhikr'); return; }
    if (act === 'import') { const f = $('#importFile'); if (f) f.click(); return; }
    if (act === 'delete') { await deleteDesk(btn); return; }
  }

  function cycleTheme() {
    const p = Store.prefs.get() || {};
    const order = ['auto', 'light', 'dark'];
    p.theme = order[(order.indexOf(p.theme || 'auto') + 1) % order.length];
    Store.prefs.set(p); applyPrefs();
    toast(p.theme);
  }

  /* ---------- forms ---------- */
  document.addEventListener('submit', async e => {
    const f = e.target;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));

    if (!S.doc) return;
    if (f.id === 'addForm') {
      addTask(data);
      const inp = f.querySelector('input[name=title]');
      if (inp) { inp.value = ''; inp.focus(); }
      return;
    }
    if (f.id === 'mf') {
      if (Games.submit(data)) { render(); const i = $('#mf input'); if (i) i.focus(); }
      return;
    }
  });

  document.addEventListener('change', e => {
    const el = e.target;
    if (!S.doc) return;
    if (el.dataset.check) { toggleTask(el.dataset.check, el.checked); return; }
    if (el.id === 'dbStatus') { S.filter.status = el.value; render(); return; }
    if (el.id === 'wardGoal') { const w = Ward.ward(); w.quran.goal = Number(el.value) || 10; touch(); Ward.render(); return; }
    if (el.id === 'dhikrEvery' || el.id === 'dhikrFrom' || el.id === 'dhikrTo') {
      const w = Ward.ward();
      if (el.id === 'dhikrEvery') w.dhikr.every = Number(el.value) || 0;
      if (el.id === 'dhikrFrom') w.dhikr.from = Number(el.value) || 0;
      if (el.id === 'dhikrTo') w.dhikr.to = Number(el.value) || 22;
      touch();
      toast(t('wd.saved'));
      return;
    }
    if (el.id === 'mushafPage') {
      const v = String(el.value || '');
      if (v.charAt(0) === 's') loadMushaf(Ward.pageOfSurah(Number(v.slice(1))));
      else if (v.charAt(0) === 'p') loadMushaf(Number(v.slice(1)));
      return;
    }
    if (el.id === 'dbSort') { S.filter.sort = el.value; render(); return; }
    if (el.id === 'importFile' && el.files && el.files[0]) { importData(el.files[0]); return; }
    if (el.dataset.edit) {
      const x = findTask(el.dataset.id);
      if (!x) return;
      x[el.dataset.edit] = el.value;
      touch();
      if (el.dataset.edit === 'status') {
        if (el.value === 'Done') { playDoneSound(); party(); praise(true); }
        render();
      }
      return;
    }
  });

  const saveTitle = debounce(() => touch(), 400);
  document.addEventListener('input', e => {
    const el = e.target;
    if (!S.doc) return;
    if (el.id === 'dbSearch') {
      S.filter.q = el.value;
      const tb = document.querySelector('.table-wrap tbody');
      if (tb) tb.innerHTML = dbRows();
      return;
    }
    if (el.dataset.pg) {
      const p = S.doc.pages.find(x => x.id === S.pageId);
      if (!p) return;
      p[el.dataset.pg] = el.value;
      p.updated = Date.now();
      if (el.dataset.pg === 'body') {
        const w = document.querySelector('.page-foot span');
        if (w) w.textContent = t('pg.words', { n: (el.value.trim().match(/\S+/g) || []).length });
      }
      saveTitle();
      return;
    }
    if (el.name === 'title' && el.form && el.form.id === 'addForm') {
      const hint = document.getElementById('qaHint');
      const parsed = QuickAdd.parse(el.value);
      if (hint) {
        if (parsed.due || parsed.at) {
          const bits = [];
          if (parsed.due) bits.push(fmtDay(parsed.due));
          if (parsed.at) bits.push(parsed.at);
          hint.textContent = t('qa.got', { when: bits.join(' · ') });
          hint.classList.add('on');
        } else { hint.textContent = ''; hint.classList.remove('on'); }
      }
      return;
    }
    if (el.dataset.edit === 'title') {
      const x = findTask(el.dataset.id);
      if (x) { x.title = el.value; saveTitle(); }
    }
  });

  window.addEventListener('hashchange', () => {
    if (!S.doc) return;
    const h = (location.hash || '').slice(1);
    if (ROUTES.includes(h) && h !== S.route) { S.route = h; render(); }
  });

  /* ---------- boot ---------- */
  /* A bad saved state must never leave a blank page. Read the saved preferences
     defensively, recover in English if the first paint throws, and give a one-tap
     reset if the layout still cannot be shown. */
  function safePrefs() {
    try {
      const p = Store.prefs.get();
      if (!p || typeof p !== 'object') { Store.prefs.set({}); return {}; }
      if (p.lang && p.lang !== 'ar' && p.lang !== 'en') { p.lang = 'en'; Store.prefs.set(p); }
      return p;
    } catch (e) { try { Store.prefs.set({}); } catch {} return {}; }
  }

  function resetApp() {
    try { caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).catch(() => {}); } catch {}
    try { navigator.serviceWorker.getRegistrations().then(rs => Promise.all(rs.map(r => r.unregister()))).catch(() => {}); } catch {}
    try { localStorage.removeItem('daydesk.prefs.v2'); } catch {}
    try { sessionStorage.clear(); } catch {}
    setTimeout(() => { try { location.replace(location.pathname + '?fresh=' + Date.now()); } catch { location.reload(); } }, 150);
  }

  function showRecovery() {
    try {
      if (document.getElementById('ddRecovery')) return;
      const el = document.createElement('div');
      el.id = 'ddRecovery';
      el.setAttribute('role', 'alertdialog');
      el.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px;background:#f6f4fd;color:#1b1430;font:15px/1.6 system-ui,sans-serif;text-align:center';
      el.innerHTML = '<div style="max-width:340px"><h1 style="font-size:19px;margin:0 0 10px">DayDesk needs a refresh</h1>' +
        '<p style="margin:0 0 16px;color:#5b5470">Something in the saved state stopped the app from drawing. This clears it without touching your tasks.</p>' +
        '<button id="ddRecoveryBtn" type="button" style="border:0;border-radius:12px;padding:13px 20px;font:600 15px system-ui;color:#fff;background:linear-gradient(120deg,#6d4aff,#e0408f)">Fix and reload</button></div>';
      document.body.appendChild(el);
      const b = document.getElementById('ddRecoveryBtn');
      if (b) b.addEventListener('click', resetApp);
    } catch {}
  }

  function bootWatch() {
    setTimeout(() => {
      try {
        const sh = document.querySelector('#shell'), wl = document.querySelector('#welcome');
        const shown = (sh && !sh.hidden) ? sh : ((wl && !wl.hidden) ? wl : null);
        if (!shown) { showRecovery(); return; }
        const r = shown.getBoundingClientRect();
        const off = r.width === 0 || r.left > window.innerWidth - 40 || r.right < 40;
        if (off && sessionStorage.getItem('dd-bootfix') !== '1') {
          sessionStorage.setItem('dd-bootfix', '1');
          resetApp();
        }
      } catch {}
    }, 3500);
  }
  window.addEventListener('error', () => {
    try { if (!document.querySelector('#shell:not([hidden]), #welcome:not([hidden])')) setTimeout(showRecovery, 900); } catch {}
  });
  window.addEventListener('unhandledrejection', () => {
    try { if (!document.querySelector('#shell:not([hidden]), #welcome:not([hidden])')) setTimeout(showRecovery, 900); } catch {}
  });

  if (/[?&]reset=1/.test(location.search)) resetApp();
  try { safePrefs(); I18N.init(); applyPrefs(); }
  catch (e) { try { I18N.set('en'); applyPrefs(); } catch (e2) { showRecovery(); } }
  bootWatch();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
    watchForNewWorker();
  }
  Ward.init({ doc: () => S.doc, t, esc, today: todayISO, prefs: () => Store.prefs.get(), save: touch, toast, praise });
  startDhikrClock();
  setTimeout(() => checkForUpdate(false), 2500);
  setInterval(() => checkForUpdate(false), 10 * 60 * 1000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    checkForUpdate(false);
    if (!S.doc) return;
    if (S.day !== todayISO()) { S.day = todayISO(); if (resetDailyTasks()) render(); else render(); }
  });
  Games.bind({
    t,
    icon: ico,
    best: k => (S.doc && S.doc.games.best[k]) ?? null,
    setBest: (k, v) => {
      const b = S.doc.games.best;
      const better = b[k] == null || (k === 'math' ? v > b[k] : v < b[k]);
      if (better) { b[k] = v; touch(); return true; }
      return false;
    },
    party
  });

  document.addEventListener('dd:render', () => { if (S.route === 'break') render(); });

  (async () => {
    if (Store.cloud && Store.adoptHashTokens(location.hash)) {
      try { history.replaceState(null, '', location.pathname); } catch {}
    }
    if (!Store.cloud) { showWelcome('name'); return; }
    if (Store.session.signedIn()) {
      try {
        const prof = await Store.profile();
        if (prof && prof.username) { await openDesk(prof.username); return; }
        showWelcome('name');
        return;
      } catch {}
    }
    showWelcome('signin');
  })();
})();
