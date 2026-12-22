/* Quick-add parsing, Arabic first. Turns "تقرير بكرة ٣ العصر" into
 * { title: 'تقرير', due: '2026-12-22', at: '15:00' } and leaves the words alone
 * when it does not recognise them. Pure functions, no DOM. */
const QuickAdd = (() => {
  const AR_DIGITS = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9' };
  const norm = s => String(s || '').replace(/[٠-٩۰-۹]/g, d => AR_DIGITS[d] || d);

  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const addDays = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };

  const WEEKDAYS = {
    sunday: 0, sun: 0, monday: 1, mon: 1, tuesday: 2, tue: 2, tues: 2, wednesday: 3, wed: 3,
    thursday: 4, thu: 4, thurs: 4, friday: 5, fri: 5, saturday: 6, sat: 6
  };
  const AR_WEEKDAYS = {
    'الأحد': 0, 'الاحد': 0, 'حد': 0,
    'الاتنين': 1, 'الإتنين': 1, 'الاتنين': 1, 'الاثنين': 1, 'اتنين': 1, 'إتنين': 1,
    'الثلاثاء': 2, 'التلات': 2, 'ثلاثاء': 2, 'تلات': 2,
    'الأربع': 3, 'الاربع': 3, 'الأربعاء': 3, 'الاربعاء': 3, 'اربع': 3,
    'الخميس': 4, 'خميس': 4,
    'الجمعة': 5, 'جمعه': 5, 'جمعة': 5,
    'السبت': 6, 'سبت': 6
  };
  const MONTHS = {
    jan: 0, january: 0, feb: 1, february: 1, mar: 2, march: 2, apr: 3, april: 3, may: 4,
    jun: 5, june: 5, jul: 6, july: 6, aug: 7, august: 7, sep: 8, sept: 8, september: 8,
    oct: 9, october: 9, nov: 10, november: 10, dec: 11, december: 11
  };

  /* next occurrence of a weekday, today counting as 0 only if "today" is not implied */
  function nextWeekday(target, from = new Date()) {
    const d = new Date(from); d.setHours(12, 0, 0, 0);
    let diff = (target - d.getDay() + 7) % 7;
    if (diff === 0) diff = 7;
    d.setDate(d.getDate() + diff);
    return d;
  }

  /* times: "٣ العصر", "3pm", "15:30", "بعد نص ساعة" style */
  function parseTime(text, lang) {
    let at = '', rest = text;

    /* explicit hh:mm or h:mm */
    const hm = rest.match(/(^|\s)(\d{1,2})[:.](\d{2})(\s|$)/);
    if (hm) {
      const h = +hm[2], m = +hm[3];
      if (h < 24 && m < 60) { at = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); rest = rest.replace(hm[0], ' '); }
    }

    /* 3pm / 3 pm / 15h */
    if (!at) {
      const ampm = rest.match(/(^|\s)(\d{1,2})\s*(am|pm|a\.m\.|p\.m\.)(\s|$)/i);
      if (ampm) {
        let h = +ampm[2] % 12;
        if (/p/i.test(ampm[3])) h += 12;
        at = String(h).padStart(2, '0') + ':00';
        rest = rest.replace(ampm[0], ' ');
      }
    }

    /* Arabic: "٣ العصر" / "3 العصر" / "بالليل" / "الصبح" */
    const AR_PARTS = [
      { re: /(?:^|\s)(\d{1,2})\s*(?:العصر|بعد الضهر|بعد الظهر|الضهر|الظهر)(?=\s|$)/, h: h => (h < 12 ? h + 12 : h) },
      { re: /(?:^|\s)(\d{1,2})\s*(?:بالليل|الليل|بالعشا|العشا)(?=\s|$)/, h: h => (h < 12 ? h + 12 : h) },
      { re: /(?:^|\s)(\d{1,2})\s*(?:الصبح|صباحا|صباحاً|الفجر)(?=\s|$)/, h: h => (h === 12 ? 0 : h) },
      { re: /(?:^|\s)(\d{1,2})\s*(?:الضهر|الظهر)(?=\s|$)/, h: h => (h < 12 ? h + 12 : h) }
    ];
    if (!at) {
      for (const part of AR_PARTS) {
        const m = rest.match(part.re);
        if (m) {
          const h = part.h(+m[1]);
          if (h >= 0 && h < 24) { at = String(h).padStart(2, '0') + ':00'; rest = rest.replace(m[0], ' '); break; }
        }
      }
    }

    /* bare Arabic part of day */
    if (!at) {
      if (/(?:^|\s)(?:العصر|بعد الضهر|بعد الظهر)(?=\s|$)/.test(rest)) { at = '15:00'; rest = rest.replace(/(?:^|\s)(?:العصر|بعد الضهر|بعد الظهر)(?=\s|$)/, ' '); }
      else if (/(?:^|\s)(?:بالليل|الليل|بالعشا|العشا)(?=\s|$)/.test(rest)) { at = '21:00'; rest = rest.replace(/(?:^|\s)(?:بالليل|الليل|بالعشا|العشا)(?=\s|$)/, ' '); }
      else if (/(?:^|\s)(?:الصبح|صباحا|صباحاً)(?=\s|$)/.test(rest)) { at = '09:00'; rest = rest.replace(/(?:^|\s)(?:الصبح|صباحا|صباحاً)(?=\s|$)/, ' '); }
    }

    /* "بعد نص ساعة" / "in 30 minutes" / "بعد ساعتين" */
    if (!at) {
      const rel = rest.match(/(?:^|\s)(?:بعد|in)\s+(\d{1,3}|نص|ساعة|ساعتين|ساعه|ساعتين)\s*(?:دقيقة|دقايق|دقيقه|minutes?|mins?|hours?|ساعة|ساعه|ساعتين)?(?=\s|$)/i);
      if (rel) {
        const mins = /نص/.test(rel[1]) ? 30 : (/ساعتين/.test(rel[1]) ? 120 : (/ساع/.test(rel[1]) ? 60 : (+rel[1] || 0)));
        if (mins > 0) {
          const d = new Date(Date.now() + mins * 60000);
          at = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
          rest = rest.replace(rel[0], ' ');
          return { at, rest, day: iso(d) };
        }
      }
    }
    return { at, rest, day: '' };
  }

  function parse(text, lang) {
    const original = String(text || '');
    let rest = ' ' + norm(original).replace(/\s+/g, ' ') + ' ';
    let due = '', at = '';
    const today = new Date(); today.setHours(12, 0, 0, 0);

    /* relative days */
    const REL = [
      [/(?:^|\s)(?:بعد بكرة|بعد بكره|day after tomorrow)(?=\s|$)/i, 2],
      [/(?:^|\s)(?:بكرة|بكره|غدا|غداً|tomorrow)(?=\s|$)/i, 1],
      [/(?:^|\s)(?:النهاردة|النهارده|اليوم|today)(?=\s|$)/i, 0]
    ];
    for (const [re, n] of REL) {
      const m = rest.match(re);
      if (m) { due = iso(addDays(n)); rest = rest.replace(m[0], ' '); break; }
    }

    /* "بعد أسبوع" / "next week" / "الأسبوع الجاي" */
    if (!due) {
      const wk = rest.match(/(?:^|\s)(?:الأسبوع الجاي|الاسبوع الجاي|الأسبوع القادم|next week|in a week)(?=\s|$)/i);
      if (wk) { due = iso(addDays(7)); rest = rest.replace(wk[0], ' '); }
    }
    if (!due) {
      const inDays = rest.match(/(?:^|\s)(?:بعد|in)\s+(\d{1,2})\s*(?:يوم|أيام|ايام|days?)(?=\s|$)/i);
      if (inDays) { due = iso(addDays(+inDays[1])); rest = rest.replace(inDays[0], ' '); }
    }

    /* weekday name: next occurrence */
    if (!due) {
      for (const [name, idx] of Object.entries(AR_WEEKDAYS)) {
        const re = new RegExp('(?:^|\\s)' + name + '(?=\\s|$)');
        if (re.test(rest)) { due = iso(nextWeekday(idx, today)); rest = rest.replace(re, ' '); break; }
      }
    }
    if (!due) {
      for (const [name, idx] of Object.entries(WEEKDAYS)) {
        const re = new RegExp('(?:^|\\s)' + name + '(?=\\s|$)', 'i');
        if (re.test(rest)) { due = iso(nextWeekday(idx, today)); rest = rest.replace(re, ' '); break; }
      }
    }

    /* "21 ديسمبر" / "21 dec" / "ديسمبر 21" */
    if (!due) {
      const dm = rest.match(/(?:^|\s)(\d{1,2})\s*(ديسمبر|يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec)\w*(?=\s|$)/i);
      if (dm) {
        const n = +dm[1];
        const name = dm[2].toLowerCase();
        const AR_MONTHS = { 'يناير':0,'فبراير':1,'مارس':2,'أبريل':3,'ابريل':3,'مايو':4,'يونيو':5,'يوليو':6,'أغسطس':7,'اغسطس':7,'سبتمبر':8,'أكتوبر':9,'اكتوبر':9,'نوفمبر':10,'ديسمبر':11 };
        const mi = name in AR_MONTHS ? AR_MONTHS[name] : MONTHS[name.slice(0, 3)];
        if (n >= 1 && n <= 31) {
          let y = today.getFullYear();
          if (mi === undefined) {
            const d = new Date(y, today.getMonth(), n);
            if (iso(d) < iso(today)) d.setMonth(d.getMonth() + 1);
            due = iso(d);
          } else {
            let d = new Date(y, mi, n);
            if (iso(d) < iso(today)) d = new Date(y + 1, mi, n);
            due = iso(d);
          }
          rest = rest.replace(dm[0], ' ');
        }
      }
    }

    /* time */
    const t = parseTime(rest, lang);
    if (t.at) { at = t.at; rest = t.rest; if (t.day && !due) due = t.day; }

    /* "الساعة ٣" with no part of day reads as 3am, which is rarely meant: bump to 15:00 */
    if (!at) {
      const bare = rest.match(/(?:^|\s)(?:الساعة|الساعه|at)\s+(\d{1,2})(?=\s|$)/i);
      if (bare) {
        const h = +bare[1];
        if (h >= 0 && h <= 23) { at = String(h).padStart(2, '0') + ':00'; rest = rest.replace(bare[0], ' '); }
      }
    }

    let title = rest.replace(/\s+/g, ' ').trim();
    title = title.replace(/\s+(?:at|الساعة|الساعه)$/i, '').replace(/^(?:at|الساعة|الساعه)\s+/i, '');
    title = title.replace(/\s+(?:بعد)$/, '').trim();
    if (!title) title = original.trim();
    return { title, due: due || '', at: at || '' };
  }

  return { parse, norm };
})();
