/* DayDesk reminders: web push subscriptions + the reminder list the sender reads.
 * Permission is asked only from a user gesture (the switch in Settings, or saving a task with a time). */
const Notify = (() => {
  const cfg = window.DAYDESK_CONFIG || {};
  const vapid = cfg.VAPID_PUBLIC_KEY || '';
  const supported = () => ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
  const b64ToBytes = b64 => {
    const pad = '='.repeat((4 - b64.length % 4) % 4);
    const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from([...raw].map(c => c.charCodeAt(0)));
  };

  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

  async function registration() {
    if (!supported()) return null;
    try {
      if (!navigator.serviceWorker.controller) {
        await navigator.serviceWorker.register('./sw.js').catch(() => {});
      }
      return await withTimeout(navigator.serviceWorker.ready, 8000);
    } catch { return null; }
  }

  async function status() {
    if (!supported() || !vapid) return 'unsupported';
    if (Notification.permission === 'denied') return 'blocked';
    const reg = await registration();
    if (!reg) return 'unsupported';
    const sub = await reg.pushManager.getSubscription();
    return sub ? 'on' : (Notification.permission === 'granted' ? 'ready' : 'off');
  }

  async function enable() {
    if (!supported() || !vapid) return { ok: false, reason: 'unsupported' };
    const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
    if (perm !== 'granted') return { ok: false, reason: perm };
    const reg = await registration();
    if (!reg) return { ok: false, reason: 'no-sw' };
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      try {
        sub = await withTimeout(reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: b64ToBytes(vapid)
        }), 12000);
      } catch { return { ok: false, reason: 'subscribe-failed' }; }
    }
    const j = sub.toJSON();
    const saved = await Store.savePushSub({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth });
    return { ok: saved, reason: saved ? 'on' : 'save-failed' };
  }

  async function disable() {
    const reg = await registration();
    if (!reg) return { ok: true };
    const sub = await reg.pushManager.getSubscription();
    if (sub) { await Store.dropPushSub(sub.endpoint).catch(() => {}); await sub.unsubscribe().catch(() => {}); }
    return { ok: true };
  }

  /* Push the client's reminder set to the server so the scheduled sender can see it. */
  async function sync(doc) {
    if (!Store.cloud || !Store.session.signedIn()) return { ok: false };
    const items = [];
    (doc.tasks || []).forEach(x => {
      if (x.status === 'Done' || !x.due || !x.at) return;
      const when = new Date(x.due + 'T' + x.at + ':00');
      if (isNaN(when) || when.getTime() < Date.now() - 864e5) return;
      items.push({ id: x.id, title: x.title, fire_at: when.toISOString() });
    });
    try { return await Store.rpc('sync_reminders', { p_items: items }); } catch { return { ok: false }; }
  }

  return { supported, status, enable, disable, sync };
})();
