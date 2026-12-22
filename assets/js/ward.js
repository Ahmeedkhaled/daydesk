/* DayDesk — الورد: أذكار الصباح والمساء، ورد القرآن، وذكر دوري.
 *
 * Texts are taken verbatim from two sources, never typed from memory:
 *   الأذكار: حصن المسلم، باب «أذكار الصباح والمساء» (24 ذكراً) - https://www.hisnmuslim.com/api/ar/27.json
 *   القرآن:  نص الرسم العثماني من مشروع تنزيل عبر api.alquran.cloud (edition quran-uthmani) - https://api.alquran.cloud/v1/quran/quran-uthmani
 */
const WARD_DATA = {
 "adhkarSource": "حصن المسلم - باب أذكار الصباح والمساء (24 ذكراً)",
 "adhkarUrl": "https://www.hisnmuslim.com/api/ar/27.json",
 "quranSource": "نص المصحف بالرسم العثماني من مشروع تنزيل عبر api.alquran.cloud (edition quran-uthmani)",
 "quranUrl": "https://api.alquran.cloud/v1/quran/quran-uthmani",
 "adhkar": [
  {
   "id": 75,
   "text": "أَعُوذُ بِاللَّهِ مِنَ الشَّيطَانِ الرَّجِيمِ ﴿اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ الْحَيُّ الْقَيُّومُ لاَ تَأْخُذُهُ سِنَةٌ وَلاَ نَوْمٌ لَّهُ مَا فِي السَّمَوَاتِ وَمَا فِي الأَرْضِ مَن ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلاَّ بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلاَ يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلاَّ بِمَا شَاء وَسِعَ كُرْسِيُّهُ السَّمَوَاتِ وَالْأَرْضَ وَلاَ يَؤُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ﴾.",
   "repeat": 1
  },
  {
   "id": 76,
   "text": "بسم الله الرحمن الرحيم ﴿قُلْ هُوَ اللَّهُ أَحَدٌ* اللَّهُ الصَّمَدُ* لَمْ يَلِدْ وَلَمْ يُولَدْ* وَلَمْ يَكُن لَّهُ كُفُواً أَحَدٌ﴾.  بسم الله الرحمن الرحيم ﴿قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ* مِن شَرِّ مَا خَلَقَ* وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ* وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ* وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ﴾.  بسم الله الرحمن الرحيم ﴿قُلْ أَعُوذُ بِرَبِّ النَّاسِ* مَلِكِ النَّاسِ* إِلَهِ النَّاسِ* مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ* الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ* مِنَ الْجِنَّةِ وَ النَّاسِ﴾ (ثلاثَ مرَّاتٍ).",
   "repeat": 3
  },
  {
   "id": 77,
   "text": "((أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيرَ مَا بَعْدَهُ ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي  هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ)). [ وإذا أمسى قال: أمسينا وأمسى الملك للَّه] [وإذا أمسى قال: رب أسألك خير ما في هذه الليلة، وخير ما بعدها، وأعوذ بك من شر ما في هذه الليلة، وشر ما بعدها.]",
   "repeat": 1
  },
  {
   "id": 78,
   "text": "((اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا ، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ)). [وإذا أمسى قال: اللَّهم بك أمسينا، وبك أصبحنا، وبك نحيا، وبك نموت، وإليك المصير.]",
   "repeat": 1
  },
  {
   "id": 79,
   "text": "((اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنوبَ إِلاَّ أَنْتَ)).",
   "repeat": 1
  },
  {
   "id": 80,
   "text": "((اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلاَئِكَتِكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلاَّ أَنْتَ وَحْدَكَ لاَ شَرِيكَ لَكَ، وَأَنَّ مُحَمَّداً عَبْدُكَ وَرَسُولُكَ)) (أربعَ مَرَّاتٍ).[ وإذا أمسى قال: اللَّهم إني أمسيت...]",
   "repeat": 4
  },
  {
   "id": 81,
   "text": "((اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لاَ شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ)). [وإذا أمسى قال: اللَّهم ما أمسى بي...]",
   "repeat": 1
  },
  {
   "id": 82,
   "text": "((اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لاَ إِلَهَ إِلاَّ أَنْتَ. اللَّهُمَّ  إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ، وَالفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ القَبْرِ، لاَ إِلَهَ إِلاَّ أَنْتَ)) (ثلاثَ مرَّاتٍ).",
   "repeat": 3
  },
  {
   "id": 83,
   "text": "((حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيهِ تَوَكَّلتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ)) (سَبْعَ مَرّاتٍ).",
   "repeat": 1
  },
  {
   "id": 84,
   "text": "((اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ: فِي دِينِي وَدُنْيَايَ وَأَهْلِي، وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَينِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي)).",
   "repeat": 1
  },
  {
   "id": 85,
   "text": "((اللَّهُمَّ عَالِمَ الغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لاَ إِلَهَ إِلاَّ أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطانِ وَشَرَكِهِ، وَأَنْ أَقْتَرِفَ عَلَى  نَفْسِي سُوءاً، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ)).",
   "repeat": 1
  },
  {
   "id": 86,
   "text": "((بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلاَ فِي السّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ)) (ثلاثَ مرَّاتٍ).",
   "repeat": 3
  },
  {
   "id": 87,
   "text": "((رَضِيتُ بِاللَّهِ رَبَّاً، وَبِالْإِسْلاَمِ دِيناً، وَبِمُحَمَّدٍ صلى الله عليه وسلم نَبِيّاً)) (ثلاثَ مرَّاتٍ).",
   "repeat": 3
  },
  {
   "id": 88,
   "text": "((يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغيثُ أَصْلِحْ لِي شَأْنِيَ كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ)).",
   "repeat": 1
  },
  {
   "id": 89,
   "text": "((أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُـمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ:فَتْحَهُ، وَنَصْرَهُ، وَنورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ)). [وإذا أمسى قال: أمسينا وأمسى الملك للَّه ربّ العالمين اللَّهم إني أسألك خير هذه الليلة: فتحها، ونصرها، ونورها، وبركتها، وهداها، وأعوذ بك من شر ما فيها، وشر ما بعدها.]",
   "repeat": 1
  },
  {
   "id": 90,
   "text": "((أَصْبَحْنا عَلَى فِطْرَةِ الْإِسْلاَمِ، وَعَلَى كَلِمَةِ الْإِخْلاَصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صلى الله عليه وسلم، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفاً مُسْلِماً وَمَا كَانَ مِنَ الْمُشرِكِينَ)). [وإذا أمسى قال: أمسينا على فطرة الإسلام...]",
   "repeat": 1
  },
  {
   "id": 91,
   "text": "((سُبْحَانَ اللَّهِ وَبِحَمْدِهِ)) (مائة مرَّةٍ).",
   "repeat": 100
  },
  {
   "id": 92,
   "text": "((لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ)) (عشرَ مرَّات) ، أَوْ (مرَّةً واحدةً عندَ الكَسَلِ).",
   "repeat": 10
  },
  {
   "id": 93,
   "text": "((لاَ إِلَهَ إِلاَّ اللَّهُ، وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ)) (مائةَ مرَّةٍ إذا أصبحَ).",
   "repeat": 100
  },
  {
   "id": 94,
   "text": "((سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ)) (ثلاثَ مرَّاتٍ إذا أصبحَ).",
   "repeat": 3
  },
  {
   "id": 95,
   "text": "((اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْماً نَافِعاً، وَرِزْقاً طَيِّباً، وَعَمَلاً مُتَقَبَّلاً)) (إذا أصبحَ).",
   "repeat": 1
  },
  {
   "id": 96,
   "text": "((أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ)) (مِائَةَ مَرَّةٍ فِي الْيَوْمِ).",
   "repeat": 100
  },
  {
   "id": 97,
   "text": "((أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ)) (ثلاثَ مرَّاتٍ إذا أمسى).",
   "repeat": 3
  },
  {
   "id": 98,
   "text": "((اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبَيِّنَا مُحَمَّدٍ)) (عشرَ مرَّاتٍ).",
   "repeat": 10
  }
 ],
 "dhikr": [
  {
   "id": 96,
   "text": "((أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ)) (مِائَةَ مَرَّةٍ فِي الْيَوْمِ).",
   "repeat": 100
  },
  {
   "id": 98,
   "text": "((اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبَيِّنَا مُحَمَّدٍ)) (عشرَ مرَّاتٍ).",
   "repeat": 10
  },
  {
   "id": 91,
   "text": "((سُبْحَانَ اللَّهِ وَبِحَمْدِهِ)) (مائة مرَّةٍ).",
   "repeat": 100
  },
  {
   "id": 92,
   "text": "((لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ)) (عشرَ مرَّات) ، أَوْ (مرَّةً واحدةً عندَ الكَسَلِ).",
   "repeat": 10
  },
  {
   "id": 83,
   "text": "((حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيهِ تَوَكَّلتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ)) (سَبْعَ مَرّاتٍ).",
   "repeat": 1
  }
 ]
};

const Ward = (() => {
  'use strict';
  let H = null;
  let tab = 'morning';
  let quran = null;
  let quranLoading = false;
  let fontPx = 26;

  const A = WARD_DATA.adhkar;
  const DH = WARD_DATA.dhikr;

  function init(helpers) { H = helpers; fontPx = (H.prefs() && H.prefs().wardFont) || 26; }
  const esc = v => H.esc(v);
  const today = () => H.today();

  function ward() {
    const d = H.doc();
    if (!d.ward || typeof d.ward !== 'object') d.ward = {};
    const w = d.ward;
    if (!w.adhkar || w.adhkar.date !== today()) w.adhkar = { date: today(), morning: {}, evening: {} };
    if (!w.quran || typeof w.quran !== 'object') w.quran = { surah: 1, ayah: 1, goal: 10, days: {} };
    if (!w.dhikr || typeof w.dhikr !== 'object') w.dhikr = { on: true, every: 2, from: 8, to: 22 };
    return w;
  }

  function adhkarDone(part) {
    const counts = ward().adhkar[part] || {};
    return A.filter(a => (counts[a.id] || 0) >= a.repeat).length;
  }

  function adhkarHtml(part) {
    const counts = ward().adhkar[part] || {};
    const done = adhkarDone(part);
    const total = A.length;
    return '<div class="ward-progress">'
      + '<div class="ward-ring" style="--p:' + Math.round(done / total * 100) + '"><span>' + done + '/' + total + '</span></div>'
      + '<div><b>' + esc(part === 'morning' ? H.t('wd.morning') : H.t('wd.evening')) + '</b>'
      + '<p class="hint" style="margin:2px 0 0">' + esc(H.t('wd.tapHint')) + '</p></div></div>'
      + '<div class="ward-list">'
      + A.map(function (a) {
          const n = counts[a.id] || 0;
          const finished = n >= a.repeat;
          return '<article class="ward-card' + (finished ? ' done' : '') + '" data-adhkar="' + a.id + '">'
            + '<p class="ward-text">' + esc(a.text) + '</p>'
            + '<div class="ward-foot">'
            + '<button type="button" class="ward-count" data-count="' + a.id + '"><span>' + n + '</span> / ' + a.repeat + '</button>'
            + (finished ? '<span class="ward-tick">✓ ' + esc(H.t('wd.done')) + '</span>' : '<span class="hint">' + esc(H.t('wd.tapToCount')) + '</span>')
            + '</div></article>';
        }).join('')
      + '</div>'
      + '<p class="ward-src">' + esc(H.t('wd.adhkarSrc')) + ' · <a href="' + esc(WARD_DATA.adhkarUrl) + '" target="_blank" rel="noopener">hisnmuslim.com</a></p>';
  }

  /* ── mushaf: one page at a time ──────────────────────────────────────
     The mushaf is the standard 604-page Madani layout. Each page is its own
     small file (1-5 KB), fetched only when it is opened, cached once seen, with
     a timeout, a visible progress line, a retry, and a clear failure message.
     Pages 1-2 ship with the app so the tab opens instantly. */
  const QP = 'assets/data/';
  const QURAN_CACHE = 'daydesk-quran-v1';
  let meta = null;
  let metaLoading = null;
  const pages = {};
  const pageLoading = {};
  let view = 'panel';           /* panel | mushaf */
  let mushafState = 'idle';     /* idle | loading | ready | error */
  let mushafPct = 0;
  let mushafErr = '';
  let shownPage = 1;

  async function cacheGet(key) {
    try {
      if (!('caches' in window)) return null;
      const c = await caches.open(QURAN_CACHE);
      const r = await c.match(key);
      return r ? await r.json() : null;
    } catch (e) { return null; }
  }
  async function cachePut(key, data) {
    try {
      if (!('caches' in window)) return;
      const c = await caches.open(QURAN_CACHE);
      await c.put(key, new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json' } }));
    } catch (e) {}
  }

  function fetchJson(url, ms, onProgress) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, ms);
    return fetch(url, { signal: ctrl.signal }).then(res => {
      if (!res.ok) throw new Error('http ' + res.status);
      if (!onProgress || !res.body || !res.body.getReader) return res.json();
      const total = Number(res.headers.get('content-length')) || 0;
      const reader = res.body.getReader();
      const chunks = [];
      let got = 0;
      const pump = () => reader.read().then(step => {
        if (step.done) {
          const all = new Uint8Array(got);
          let off = 0;
          chunks.forEach(ch => { all.set(ch, off); off += ch.length; });
          return JSON.parse(new TextDecoder('utf-8').decode(all));
        }
        chunks.push(step.value);
        got += step.value.length;
        try { onProgress(total ? Math.min(99, Math.round(got / total * 100)) : 0); } catch (e) {}
        return pump();
      });
      return pump();
    }).finally(() => clearTimeout(timer));
  }

  async function loadMeta() {
    if (meta) return meta;
    if (metaLoading) return metaLoading;
    metaLoading = (async () => {
      const cached = await cacheGet(QP + 'quran-meta.json');
      if (cached && cached.pageStarts) { meta = cached; metaLoading = null; return meta; }
      try {
        const m = await fetchJson(QP + 'quran-meta.json', 8000);
        if (m && m.pageStarts) { meta = m; cachePut(QP + 'quran-meta.json', m); }
      } catch (e) {}
      metaLoading = null;
      return meta;
    })();
    return metaLoading;
  }

  function totalPages() { return (meta && meta.totalPages) || 604; }
  function surahInfo(n) { return meta ? meta.surahs.find(x => x.n === Number(n)) || null : null; }
  function pageOfAyah(ayah) {
    const a = Number(ayah) || 1;
    if (!meta || !meta.pageStarts) return 1;
    let lo = 0, hi = meta.pageStarts.length - 1;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (meta.pageStarts[mid] <= a) lo = mid; else hi = mid - 1;
    }
    return lo + 1;
  }
  function pageOfSurah(n) { const i = surahInfo(n); return i ? i.startPage : 1; }

  async function loadPage(n, onProgress) {
    n = Math.min(totalPages(), Math.max(1, Number(n) || 1));
    if (pages[n]) return pages[n];
    if (pageLoading[n]) return pageLoading[n];
    const url = QP + 'page/' + String(n).padStart(3, '0') + '.json';
    pageLoading[n] = (async () => {
      const cached = await cacheGet(url);
      if (cached && cached.ayahs) { pages[n] = cached; delete pageLoading[n]; return cached; }
      try {
        const d = await fetchJson(url, 12000, onProgress);
        if (d && d.ayahs) { pages[n] = d; cachePut(url, d); }
        delete pageLoading[n];
        return pages[n] || null;
      } catch (e) { delete pageLoading[n]; throw e; }
    })();
    return pageLoading[n];
  }

  function paintBody() {
    const b = document.getElementById('wardBody');
    if (!b) return;
    b.innerHTML = body();
    document.querySelectorAll('.ward-tab').forEach(el => {
      const on = el.dataset.tab === tab;
      el.classList.toggle('on', on);
      el.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (tab === 'quran' && view === 'mushaf' && mushafState === 'ready') bindSwipe();
  }

  function bindSwipe() {
    const box = document.getElementById('mushafPage');
    if (!box || box.dataset.swipe === '1') return;
    box.dataset.swipe = '1';
    let x0 = 0, y0 = 0, moved = false;
    box.addEventListener('touchstart', e => {
      const t = e.touches[0]; if (!t) return;
      x0 = t.clientX; y0 = t.clientY; moved = false;
    }, { passive: true });
    box.addEventListener('touchmove', e => { if (e.touches[0] && Math.abs(e.touches[0].clientX - x0) > 24) moved = true; }, { passive: true });
    box.addEventListener('touchend', e => {
      const t = e.changedTouches[0]; if (!t || !moved) return;
      const dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;
      /* swipe left goes forward in an RTL page, swipe right goes back */
      openMushaf(shownPage + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  async function openMushaf(page) {
    const w = ward().quran;
    let target = page;
    if (target === undefined || target === null) target = w.page || pageOfAyah(w.ayah);
    target = Math.min(totalPages(), Math.max(1, Number(target) || 1));
    view = 'mushaf';
    mushafErr = '';
    shownPage = target;
    if (pages[target]) { mushafState = 'ready'; paintBody(); return; }
    mushafState = 'loading';
    mushafPct = 0;
    paintBody();
    await loadMeta();
    try {
      await loadPage(target, pct => {
        if (pct !== mushafPct) {
          mushafPct = pct;
          const bar = document.querySelector('#mushafProgress');
          if (bar) bar.style.width = pct + '%';
          const lab = document.querySelector('#mushafPct');
          if (lab) lab.textContent = pct ? pct + '%' : '';
        }
      });
      mushafState = pages[target] ? 'ready' : 'error';
      if (mushafState === 'error') mushafErr = 'fail';
    } catch (e) {
      mushafState = 'error';
      mushafErr = (e && e.name === 'AbortError') ? 'timeout' : 'fail';
    }
    paintBody();
  }

  function closeMushaf() { view = 'panel'; mushafState = 'idle'; paintBody(); }

  function quranPos() {
    const q = ward().quran;
    const info = surahInfo(q.surah);
    return { surah: q.surah, ayah: q.ayah, page: q.page || pageOfAyah(q.ayah), name: info ? info.name : '' };
  }

  function quranHtml() {
    const q = ward().quran;
    const days = q.days || {};
    const doneToday = days[today()] || 0;
    let streak = 0;
    const d = new Date();
    for (;;) { const k = d.toISOString().slice(0, 10); if (days[k]) { streak++; d.setDate(d.getDate() - 1); } else break; }
    const pos = quranPos();
    const pct = Math.min(100, Math.round(doneToday / Math.max(1, q.goal) * 100));
    const place = H.t('wd.placeLine', { page: pos.page, name: pos.name || '', n: pos.ayah });
    return '<div class="ward-progress">'
      + '<div class="ward-ring" style="--p:' + pct + '"><span>' + doneToday + '/' + q.goal + '</span></div>'
      + '<div><b>' + esc(H.t('wd.todayWard')) + '</b>'
      + '<p class="hint" style="margin:2px 0 0">' + esc(H.t('wd.ayahsToday', { n: doneToday })) + (streak ? ' · ' + esc(H.t('wd.streak', { n: streak })) : '') + '</p></div></div>'
      + '<div class="ward-row"><label class="hint" for="wardGoal">' + esc(H.t('wd.goal')) + '</label>'
      + '<select id="wardGoal">' + [5, 10, 15, 20, 30, 50, 100].map(n => '<option value="' + n + '"' + (n === q.goal ? ' selected' : '') + '>' + n + ' ' + esc(H.t('wd.ayahUnit')) + '</option>').join('') + '</select></div>'
      + '<div class="ward-row"><label class="hint">' + esc(H.t('wd.position')) + '</label>'
      + '<span class="ward-pos">' + esc(place) + '</span></div>'
      + '<div class="ward-actions"><button type="button" class="btn primary" data-warddone>' + esc(H.t('wd.finishedToday')) + '</button>'
      + '<button type="button" class="btn" data-mushaf>' + esc(H.t('wd.openMushaf')) + '</button></div>'
      + '<p class="ward-src">' + esc(H.t('wd.quranSrc')) + '</p>';
  }

  function mushafLoadingHtml() {
    return '<div class="mushaf-load">'
      + '<p class="mushaf-load-title">' + esc(H.t('wd.loadingPage', { n: shownPage })) + '</p>'
      + '<div class="mushaf-bar-track"><i id="mushafProgress" style="width:' + (mushafPct || 0) + '%"></i></div>'
      + '<p class="hint"><span id="mushafPct">' + (mushafPct ? mushafPct + '%' : '') + '</span> ' + esc(H.t('wd.firstTime')) + '</p>'
      + '<div class="ward-actions"><button type="button" class="btn" data-mushafback>' + esc(H.t('wd.back')) + '</button></div>'
      + '</div>';
  }

  function mushafErrorHtml() {
    return '<div class="mushaf-load">'
      + '<p class="mushaf-load-title">' + esc(H.t(mushafErr === 'timeout' ? 'wd.loadSlow' : 'wd.loadFail')) + '</p>'
      + '<p class="hint">' + esc(H.t('wd.firstTime')) + '</p>'
      + '<div class="ward-actions"><button type="button" class="btn primary" data-mushafretry>' + esc(H.t('wd.retry')) + '</button>'
      + '<button type="button" class="btn" data-mushafback>' + esc(H.t('wd.back')) + '</button></div>'
      + '</div>';
  }

  function mushafHtml(pg) {
    const q = ward().quran;
    const n = pg.n;
    const names = [];
    pg.ayahs.forEach(a => { if (names.indexOf(a.sn) === -1) names.push(a.sn); });
    const opts = [];
    if (meta) meta.surahs.forEach(x => opts.push('<option value="s' + x.n + '">' + x.n + '. ' + esc(x.name) + '</option>'));
    for (let p = 1; p <= totalPages(); p++) opts.push('<option value="p' + p + '"' + (p === n ? ' selected' : '') + '>' + H.t('wd.pageN', { n: p }) + '</option>');
    return '<div class="mushaf-bar">'
      + '<button type="button" class="icon-btn" data-page="' + (n + 1) + '"' + (n >= totalPages() ? ' disabled' : '') + ' aria-label="' + esc(H.t('wd.next')) + '">›</button>'
      + '<select id="mushafPage">' + opts.join('') + '</select>'
      + '<button type="button" class="icon-btn" data-page="' + (n - 1) + '"' + (n <= 1 ? ' disabled' : '') + ' aria-label="' + esc(H.t('wd.prev')) + '">‹</button>'
      + '<button type="button" class="icon-btn" data-font="-1" aria-label="أصغر">أ−</button>'
      + '<button type="button" class="icon-btn" data-font="1" aria-label="أكبر">أ+</button></div>'
      + '<div class="mushaf" style="font-size:' + fontPx + 'px">'
      + (names.length ? '<h3 class="mushaf-name">' + names.map(x => esc(x)).join(' · ') + '</h3>' : '')
      + pg.ayahs.map(a => '<span class="ayah' + (a.n === q.ayah ? ' here' : '') + '" data-ayah="' + a.n + '" data-s="' + a.s + '">' + esc(a.t) + ' <span class="ayah-n">' + a.an + '</span></span>').join(' ')
      + '</div>'
      + '<div class="mushaf-foot"><span class="hint">' + esc(H.t('wd.pageN', { n: n })) + ' / ' + totalPages() + '</span>'
      + '<button type="button" class="btn quiet" data-mushafback>' + esc(H.t('wd.back')) + '</button></div>'
      + '<p class="hint">' + esc(H.t('wd.hereHint')) + '</p>';
  }

  function mushafScreen() {
    if (mushafState === 'loading' || mushafState === 'idle') return mushafLoadingHtml();
    if (mushafState === 'error') return mushafErrorHtml();
    const pg = pages[shownPage];
    return pg ? mushafHtml(pg) : mushafErrorHtml();
  }

  function dhikrHtml() {
    const d = ward().dhikr;
    const cur = DH[Math.floor(Date.now() / 60000) % DH.length];
    return '<div class="ward-card dhikr-card"><p class="ward-text">' + esc(cur.text) + '</p></div>'
      + '<div class="ward-row"><label class="hint" for="dhikrEvery">' + esc(H.t('wd.every')) + '</label>'
      + '<select id="dhikrEvery">' + [[0, H.t('wd.off')], [2, H.t('wd.min2')], [5, H.t('wd.min5')], [10, H.t('wd.min10')], [15, H.t('wd.min15')], [30, H.t('wd.min30')], [60, H.t('wd.hour')], [120, H.t('wd.hour2')]]
          .map(([v, l]) => '<option value="' + v + '"' + (Number(d.every) === v ? ' selected' : '') + '>' + esc(l) + '</option>').join('') + '</select></div>'
      + '<div class="ward-row"><label class="hint">' + esc(H.t('wd.window')) + '</label><span class="ward-pos">'
      + '<select id="dhikrFrom">' + Array.from({ length: 24 }, (_, i) => i).map(h => '<option value="' + h + '"' + (Number(d.from) === h ? ' selected' : '') + '>' + String(h).padStart(2, '0') + ':00</option>').join('') + '</select>'
      + ' – '
      + '<select id="dhikrTo">' + Array.from({ length: 24 }, (_, i) => i).map(h => '<option value="' + h + '"' + (Number(d.to) === h ? ' selected' : '') + '>' + String(h).padStart(2, '0') + ':00</option>').join('') + '</select></span></div>'
      + '<div class="ward-actions"><button type="button" class="btn primary" data-dhikrnow>' + esc(H.t('wd.now')) + '</button>'
      + (('Notification' in window) && Notification.permission === 'default'
          ? '<button type="button" class="btn" data-notif>' + esc(H.t('wd.enableNotif')) + '</button>' : '')
      + '</div>'
      + '<p class="hint" style="margin-top:10px">' + esc(H.t('wd.notifNote')) + '</p>'
      + '<p class="ward-src">' + esc(H.t('wd.dhikrSrc')) + ' · <a href="' + esc(WARD_DATA.adhkarUrl) + '" target="_blank" rel="noopener">hisnmuslim.com</a></p>';
  }

  function body() {
    if (tab === 'morning') return adhkarHtml('morning');
    if (tab === 'evening') return adhkarHtml('evening');
    if (tab === 'quran') return view === 'mushaf' ? mushafScreen() : quranHtml();
    return dhikrHtml();
  }

  function render() {
    paintBody();
    if (tab === 'quran') {
      /* warm the index and the page he is on, quietly, so the button is instant */
      if (!meta) loadMeta().then(() => { if (tab === 'quran' && view === 'panel') paintBody(); });
      const p = ward().quran.page || pageOfAyah(ward().quran.ayah);
      if (!pages[p]) loadPage(p).catch(() => {});
    }
  }

  function setTab(next) { tab = next; if (next !== 'quran') view = 'panel'; render(); }

  return {
    init, render, setTab, ward, data: WARD_DATA, dhikr: () => DH,
    openMushaf, closeMushaf, loadMeta, loadPage, pageOfAyah, pageOfSurah, surahInfo,
    get tab() { return tab; },
    get view() { return view; },
    get meta() { return meta; },
    get page() { return shownPage; },
    setFont(px) { fontPx = px; }
  };
})();
