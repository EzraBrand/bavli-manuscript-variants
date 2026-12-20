// names.js: sage-name variants between the Vilna print and the other witnesses.
// Paste into a tab of https://shas.alhatorah.org after fetch.js has stored the tractate in IndexedDB
// 'censor-pilot', then: const R = await NM_run('Avodah Zarah'); window.NM holds every event.
// A "name unit" is title + name (+ "בר X" up to twice). A manuscript "ר׳" counts as either רב or רבי.
window.NM_run = async (TR) => {
  const db = await new Promise(ok => { const r = indexedDB.open('censor-pilot'); r.onsuccess = () => ok(r.result); });
  const all = await new Promise(ok => { const t = db.transaction('seg'); const s = t.objectStore('seg');
    const k = s.getAllKeys(), v = s.getAll(); t.oncomplete = () => ok(k.result.map((x, i) => [x, v.result[i]])); });
  const key = k => { const [, a, n] = k.split('|'); return parseInt(a) * 1000 + (a.endsWith('b') ? 500 : 0) + +n; };
  const rows = all.filter(([k]) => k.startsWith(TR + '|')).sort((p, q) => key(p[0]) - key(q[0]));

  const FIN = w => w.replace(/[ךםןףץ]/g, c => 'כמנפצ'['ךםןףץ'.indexOf(c)]);
  const UNF = s => s.split(' ').map(w => w.replace(/[כמנפצ]$/, c => 'ךםןףץ'['כמנפצ'.indexOf(c)])).join(' ');
  const toks = s => (s || '').replace(/[\[\]]/g, '').replace(/[.,:;!?(){}<>\-–—*|]/g, ' ').split(/\s+/).filter(Boolean);
  const bare = w => FIN(w.replace(/[׳״"'’`?]/g, ''));
  const sk1 = w => { const a = bare(w); return a.length > 1 ? a[0] + a.slice(1).replace(/[ויא]/g, '') : a; };
  const abbr = w => /[׳'’]$/.test(w);
  const weq = (a, b) => { const A = sk1(a), B = sk1(b); if (A === B) return true;
    if (abbr(a) && A.length >= 2 && B.startsWith(A)) return true; if (abbr(b) && B.length >= 2 && A.startsWith(B)) return true; return false; };
  const cn = w => FIN(w).replace(/ייי/g, 'יי').replace(/וו/g, 'ו');

  const ALIAS = { 'זעירא': 'זירא', 'יוסה': 'יוסי', 'אילעאי': 'אילעא', 'אלעאי': 'אילעא', 'אושעיא': 'הושעיא', 'אבון': 'אבין',
    'חייה': 'חייא', 'ראבינא': 'רבינא' };
  const LIST = ('אביי רבא רבה רבינא ראבינא שמואל יוחנן אלעזר אליעזר יונתן יוסף נחמן חסדא הונא יהודה פפא אשי כהנא ששת זירא ' +
    'זעירא אבהו אמי אסי חייא חייה חנינא חנניה חנא יצחק אחא אדא ספרא דימי אבין אבון יעקב שמעון מאיר יוסי יוסה ישמעאל עקיבא ' +
    'טרפון גמליאל יהושע נתן ירמיה אילעא אילעאי אלעאי ביבי מנשיא משרשיא מרי זביד הושעיא אושעיא שילא טביומי שימי יימר אמימר ' +
    'נחמיה דוסא אלכסנדרי לוי חלבו חמא תחליפא אידי ייבא הלל שמאי ברונא עוקבא עולא אבימי אבדימי ינאי חזקיה אחאי שיזבי סימון ' +
    'סימאי יהודאי חנן מתנה גידל זעירי יוחאי פדת עמרם אויא רחומי חגי ברכיה פנחס תנחום שמלאי חיננא המנונא נחומי קטינא דוסתאי ' +
    'חלפתא בנאה צדוק אבא זוטרא יאשיה אחי טבי רפרם נחום יוסטאי חילקיה אבדימי ביסנא פפי עקביה קיסמא יועזר יהוצדק אהבה').split(' ');
  const NAMES = new Map(); for (const w of LIST) NAMES.set(cn(w), cn(ALIAS[w] || w));
  const UNTITLED = new Set(['אביי', 'רבא', 'רבה', 'רבינא', 'ראבינא', 'שמואל', 'עולא', 'לוי', 'אמימר', 'חזקיה', 'הלל', 'שמאי',
    'זעירי', 'רפרם'].map(cn));
  const STOP = new Set(['אמ', 'אמר', 'אל', 'אי', 'אח', 'או', 'אומ', 'אית', 'אב', 'הא', 'יה', 'מ', 'מר']);  // אמ׳ = אמר, not אמי
  const TT = { 'ר': 'R', 'רבי': 'רבי', 'רב': 'רב', 'רבן': 'רבן', 'מר': 'מר' };
  const ACR = {}; for (const [a, t, n] of [['רל', '', 'ריש לקיש'], ['רשבל', '', 'ריש לקיש'], ['רש', 'R', 'שמעון'], ['רמ', 'R', 'מאיר'],
    ['רע', 'R', 'עקיבא'], ['רנ', 'רב', 'נחמן'], ['רפ', 'רב', 'פפא'], ['ריבל', 'רבי', 'יהושע בר לוי'],
    ['רשבג', 'רבן', 'שמעון בר גמליאל'], ['רשבי', 'רבי', 'שמעון בר יוחאי']]) ACR[a] = [t, cn(n)];
  // an abbreviated name keeps its ׳ ("נחמ׳") and matches any name that it begins (nameEq)
  // a spelling with an extra ו/י (יהושוע) is the name; an abbreviation is not read this way
  const skn = k => k[0] + k.slice(1).replace(/[וי]/g, ''); const NK = new Map(); for (const [k, v] of NAMES) { const s = skn(k); NK.set(s, NK.has(s) && NK.get(s) !== v ? null : v); }
  const resolveB = (b, isAbbr) => { b = cn(b); if (NAMES.has(b)) return NAMES.get(b);
    if (!isAbbr) { const v = b.length >= 3 && NK.get(skn(b)); if (v && b.length > v.length && b.slice(-1) === v.slice(-1)) return v; }
    if (isAbbr && b.length >= 2 && !STOP.has(b) && [...NAMES.keys()].some(k => k.startsWith(b))) return b + '׳'; return null; };
  const wEq = (x, y) => x === y || (x.endsWith('׳') && y.startsWith(x.slice(0, -1))) || (y.endsWith('׳') && x.startsWith(y.slice(0, -1)));
  const nameEq = (a, b) => { const A = a.split(' '), B = b.split(' '); return A.length === B.length && A.every((x, i) => wEq(x, B[i])); };
  const hasAbbr = n => n.includes('׳');
  const short = (a, b) => { const A = a.split(' '), B = b.split(' '); const [S, L] = A.length < B.length ? [A, B] : [B, A];
    return S.length < L.length && S.every((x, i) => wEq(x, L[i])); };  // רב נחמן ~ רב נחמן בר יצחק
  const pre = (b, f) => { for (let k = 0; k <= 2 && k < b.length; k++) {
      if (k && !/^[ודלבכשמה]+$/.test(b.slice(0, k))) break; const r = f(b.slice(k)); if (r) return r; } return null; };

  function units(T) { const U = [];
    for (let i = 0; i < T.length; i++) { const t = T[i], b = bare(t); let u = null, n = 1;
      if (/[״"]|׳./.test(t)) { const a = pre(b, r => ACR[r] ? r : null); if (a) u = { title: ACR[a][0], name: ACR[a][1] }; }
      if (!u && abbr(t) && pre(b, r => r === 'מר' ? r : null) && T[i + 1]) {  // מר׳ = מרבי
        const nx = resolveB(bare(T[i + 1]), abbr(T[i + 1])); if (nx) { u = { title: 'R', name: nx }; n = 2; } }
      if (!u && abbr(t) && pre(b, r => r === 'רב' ? r : null)) u = { title: '', name: 'רב׳' };  // רב׳ = רבא or רבה
      if (!u && /[״"]|׳./.test(t) && pre(b, r => r === 'אר' ? r : null) && T[i + 1]) {  // א״ר = אמר רבי/רב
        const nx = resolveB(bare(T[i + 1]), abbr(T[i + 1])); if (nx) { u = { title: 'R', name: nx }; n = 2; } }
      if (!u && b === 'ריש' && T[i + 1] && bare(T[i + 1]) === 'לקיש') { u = { title: '', name: cn('ריש לקיש') }; n = 2; }
      if (!u) { const ti = pre(b, r => TT[r] ? r : null);
        if (ti && T[i + 1]) { const nx = resolveB(bare(T[i + 1]), abbr(T[i + 1])); if (nx) { u = { title: TT[ti], name: nx }; n = 2; } }
        if (!u && (ti === 'רב' || ti === 'רבי')) u = { title: '', name: ti };
        if (!u) { const nm = pre(cn(b), r => UNTITLED.has(r) ? r : null); if (nm) u = { title: '', name: NAMES.get(nm) }; } }
      if (u) {
        for (let g = 0; g < 2; g++) { const p = T[i + n], q = T[i + n + 1];
          if (!(p && q && /^(בר|בנ)$/.test(bare(p)))) break;
          if (/^(בר|בנ)$/.test(bare(q)) && T[i + n + 2]) { u.name += ' בר בר ' + (resolveB(bare(T[i + n + 2]), abbr(T[i + n + 2])) || cn(bare(T[i + n + 2]))); n += 3; break; }
          u.name += ' בר ' + (resolveB(bare(q), abbr(q)) || cn(bare(q))); n += 2; }
        if (u.name === cn('שמעון בר לקיש')) { u.title = ''; u.name = cn('ריש לקיש'); }
        u.t = T.slice(i, i + n).join(' '); U.push(u); i += n - 1;
      } else U.push({ t });
    }
    return U; }
  const teq = (a, b) => a === b || !a || !b || (a === 'R' && b !== 'מר') || (b === 'R' && a !== 'מר');
  const ueq = (a, b) => (a.name || b.name) ? (!!a.name && !!b.name && nameEq(a.name, b.name) && teq(a.title, b.title)) : weq(a.t, b.t);
  const disp = u => (((u.title === 'R' ? 'ר׳' : u.title) + ' ' + UNF(u.name)).trim());
  const bareName = u => UNF(u.name);
  function align(X, Y) { const n = X.length, m = Y.length; const D = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = ueq(X[i], Y[j]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    const out = []; let i = 0, j = 0, cur = null; const fl = () => { if (cur) { out.push(cur); cur = null; } };
    while (i < n || j < m) { if (i < n && j < m && ueq(X[i], Y[j])) { fl(); out.push({ eq: true, i, j }); i++; j++; }
      else if (j < m && (i >= n || D[i][j + 1] >= D[i + 1][j])) { (cur = cur || { x: [], y: [] }).y.push(j); j++; }
      else { (cur = cur || { x: [], y: [] }).x.push(i); i++; } }
    fl(); return out; }

  const per = {}, pairs = new Map(), vnames = new Map(), cross = new Map(), events = []; let segs = 0;
  for (const [k, v] of rows) {
    const vil = v.find(x => x[0].includes('וילנא')); if (!vil) continue; segs++;
    const VT = toks(vil[1].join(' ')), VU = units(VT), ref = k.split('|').slice(1).join(':');
    VU.forEach(u => { if (u.name) { const d = disp(u); if (!vnames.has(d)) vnames.set(d, { n: 0, read: 0, diff: 0 }); vnames.get(d).n++; } });
    for (const [wn, cells] of v) {
      if (wn === vil[0]) continue; const WT = toks(cells.join(' ')); if (WT.length < 0.5 * VT.length) continue;
      const WU = units(WT); const st = per[wn] = per[wn] || { segs: 0, same: 0, name: 0, title: 0, short: 0, complex: 0, other: 0, omitted: 0 }; st.segs++;
      const ctx = i => VU.slice(Math.max(0, i - 4), i).map(u => u.t).join(' ');
      const rec = (i, d) => { const kk = ref + '|' + i; if (!cross.has(kk)) cross.set(kk, { ref, v: disp(VU[i]), vb: bareName(VU[i]), ctx: ctx(i), r: {} }); cross.get(kk).r[wn] = d; };
      for (const r of align(VU, WU)) {
        if (r.eq) { const u = VU[r.i]; if (u.name) { st.same++; vnames.get(disp(u)).read++; rec(r.i, bareName(WU[r.j])); } continue; }
        const vx = r.x.filter(i => VU[i].name), wy = r.y.filter(j => WU[j].name); if (!vx.length) continue;
        if (wy.length === vx.length) vx.forEach((i, q) => { const a = VU[i], b = WU[wy[q]];
          const kind = nameEq(a.name, b.name) ? 'title' : short(a.name, b.name) ? 'short' : 'name'; st[kind]++; const s = vnames.get(disp(a)); s.read++; s.diff++;
          const pk = disp(a) + ' → ' + disp(b); if (!pairs.has(pk)) pairs.set(pk, { v: disp(a), w: disp(b), kind, n: 0, wits: {}, refs: [] });
          const p = pairs.get(pk); p.n++; p.wits[wn] = (p.wits[wn] || 0) + 1; if (p.refs.length < 6) p.refs.push(ref + ' ' + wn.replace(/^(MS|Printing) /, ''));
          events.push({ ref, wit: wn, kind, vilna: a.t, witness: b.t, v: disp(a), w: disp(b), ctx: ctx(i) }); rec(i, bareName(b)); });
        else if (!r.y.length) vx.forEach(() => st.omitted++);
        else if (!wy.length) vx.forEach(() => st.other++);
        else vx.forEach(i => { st.complex++; events.push({ ref, wit: wn, kind: 'complex', vilna: VU[i].t, witness: r.y.map(j => WU[j].t).join(' '), v: disp(VU[i]), w: wy.map(j => disp(WU[j])).join(' / '), ctx: ctx(i) }); });
      }
    }
  }
  // the manuscripts among themselves (titles ignored), and places where Vilna stands alone
  const MAIN = /Munich 95|ביהמל 15|Paris 1337/;  // the three whole manuscripts
  const msms = new Map(), alone = [];
  for (const c of cross.values()) {
    const ms = Object.entries(c.r).filter(([w]) => MAIN.test(w));
    for (let a = 0; a < ms.length; a++) for (let b = a + 1; b < ms.length; b++) if (!nameEq(ms[a][1], ms[b][1]) && !hasAbbr(ms[a][1] + ms[b][1]) && !short(ms[a][1], ms[b][1])) {
      const pk = [ms[a][1], ms[b][1]].sort().join(' ~ '); if (!msms.has(pk)) msms.set(pk, { pair: pk, n: 0, refs: [] });
      const p = msms.get(pk); p.n++; if (p.refs.length < 5) p.refs.push(c.ref); }
    const rd = Object.entries(c.r).filter(([w]) => MAIN.test(w) || w.startsWith('Printing')).map(([, x]) => x); if (rd.length >= 2 && !rd.some(hasAbbr) && rd.every(x => x === rd[0]) && !nameEq(rd[0], c.vb) && !short(rd[0], c.vb)) alone.push({ ref: c.ref, vilna: c.v, others: rd[0], n: rd.length, ctx: c.ctx });
  }
  const P = [...pairs.values()].sort((a, b) => b.n - a.n);
  window.NM = { TR, segs, per, pairs: P, msms: [...msms.values()].sort((a, b) => b.n - a.n), alone, events,
    vnames: [...vnames].map(([d, s]) => ({ name: d, ...s })).sort((a, b) => b.n - a.n) };
  return { segs, vilnaNames: [...vnames.values()].reduce((a, s) => a + s.n, 0), distinct: vnames.size, events: events.length, alone: alone.length };
};
