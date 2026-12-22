/* DayDesk recovery.
   A saved preference or a stale cache must never leave a blank page.
   Open the app once with ?reset=1 to clear the caches, the service worker and the
   saved preferences, then reload into a clean start. Tasks and notes are kept:
   they live in the account (or in the document key, which this does not touch). */
(function () {
  var q = location.search || '';
  if (!/[?&]reset=1/.test(q)) return;

  function clearPrefs() {
    try { localStorage.removeItem('daydesk.prefs.v2'); } catch (e) {}
    try { sessionStorage.clear(); } catch (e) {}
  }
  function go() {
    var url = location.pathname + '?fresh=' + Date.now();
    try { location.replace(url); } catch (e) { location.href = url; }
  }

  try {
    if (window.caches && caches.keys) {
      caches.keys()
        .then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
        .then(function () {
          if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
            return navigator.serviceWorker.getRegistrations().then(function (rs) {
              return Promise.all(rs.map(function (r) { return r.unregister(); }));
            });
          }
        })
        .then(function () { clearPrefs(); go(); })
        .catch(function () { clearPrefs(); go(); });
    } else {
      clearPrefs(); go();
    }
  } catch (e) { clearPrefs(); go(); }
})();
