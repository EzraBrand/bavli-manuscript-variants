// variants.js: how much do the witnesses differ from Vilna in each segment, and where does the variation cluster?
// Paste into a tab of https://shas.alhatorah.org after fetch.js has stored the tractate (IndexedDB 'censor-pilot');
// then: const R = await VR_run('Berakhot'); R.segs has one row per segment.
// Distance of a witness in a segment = 1 - 2*LCS/(|Vilna|+|witness|), on word skeletons (no inner ו/י/א, final
// letters normal, an abbreviation with ׳ matches the word it begins). 0 = same words, 1 = nothing shared.
window.VR_run = async (TR) => {
  const db = await new Promise(ok => { const r = indexedDB.open('censor-pilot'); r.onsuccess = () => ok(r.result); });
  const all = await new Promise(ok => { const t = db.transaction('seg'); const s = t.objectStore('seg');
    const k = s.getAllKeys(), v = s.getAll(); t.oncomplete = () => ok(k.result.map((x, i) => [x, v.result[i]])); });
  const key = k => { const [, a, n] = k.split('|'); return parseInt(a) * 1000 + (a.endsWith('b') ? 500 : 0) + +n; };
  const rows = all.filter(([k]) => k.startsWith(TR + '|')).sort((p, q) => key(p[0]) - key(q[0]));
  const FIN = w => w.replace(/[ךםןףץ]/g, c => 'כמנפצ'['ךםןףץ'.indexOf(c)]);
  const toks = s => (s || '').replace(/[\[\]]/g, '').replace(/[.,:;!?(){}<>\-–—*|]/g, ' ').split(/\s+/).filter(Boolean);
  const bare = w => FIN(w.replace(/[׳״"'’`?]/g, ''));
  const sk1 = w => { const a = bare(w); return a.length > 1 ? a[0] + a.slice(1).replace(/[ויא]/g, '') : a; };
  const abbr = w => /[׳'’]$/.test(w);
  function lcs(X, Y) { // X, Y: arrays of [skeleton, isAbbr]
    const m = Y.length; let prev = new Uint16Array(m + 1), cur = new Uint16Array(m + 1);
    const eq = (a, b) => a[0] === b[0] || (a[1] && (a[0].length >= 2 || a[0] === 'ר') && b[0].startsWith(a[0])) || (b[1] && (b[0].length >= 2 || b[0] === 'ר') && a[0].startsWith(b[0]));
    for (let i = 1; i <= X.length; i++) { for (let j = 1; j <= m; j++) cur[j] = eq(X[i - 1], Y[j - 1]) ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
      [prev, cur] = [cur, prev]; cur.fill(0); }
    return prev[m]; }
  const prep = T => T.map(w => [sk1(w), abbr(w)]);
  const NAME = /^[ודלכשה]*(ר׳|רבי|רב|רבן|רבא|רבה|אביי|שמואל|רבינא|א״ר|וא״ר|דא״ר|ר״ל|ריב״ל|ר״נ|ר״פ|ר״ש|ר״מ|ר״ע|עולא|אמימר)$/;
  const BAR = /(^| )(תנו רבנן|ת״ר|תניא|דתניא|והתניא|תנא|תנן|דתנן|והתנן|מיתיבי|תא שמע|ת״ש)( |$)/;
  const STORY = /(^| )(מעשה|ההוא גברא|ההוא מרבנן|הוה קאזיל|הוו יתבי|אתא לקמיה|איקלע|כי נח נפשיה|שלח ליה)( |$)/;
  const segs = []; let mish = true, ch = 1, prevHadran = false;
  for (const [k, v] of rows) {
    const vil = v.find(x => x[0].includes('וילנא')); if (!vil) continue;
    const nC = vil[1].length; const V = toks(vil[1].join(' ')); if (!V.length) continue;
    if (prevHadran) { ch++; mish = true; }  // a chapter opens with its mishnah
    const vt = V.join(' '); prevHadran = /הדרן/.test(vt);
    const f = bare(V[0]); if (/^מתני/.test(f)) mish = true; else if (/^גמ/.test(f)) mish = false;
    const names = V.filter(w => NAME.test(w)).length;
    const type = mish ? 'mishnah' : BAR.test(vt) ? 'baraita/citation' : names ? 'named' : 'anonymous';
    const row = { ref: k.split('|').slice(1).join(':'), ch, n: V.length, type, story: STORY.test(vt), names, first: V.slice(0, 6).join(' '), d: {} };
    const PV = prep(V);
    for (const [wn, cells] of v) {
      if (wn === vil[0]) continue; const W = toks(cells.slice(0, nC).join(' '));
      if (V.length < 4 || W.length < 0.5 * V.length) continue;
      row.d[wn] = +(1 - 2 * lcs(PV, prep(W)) / (V.length + W.length)).toFixed(3);
    }
    segs.push(row);
  }
  // main witnesses: those that cover at least 30% of the segments
  const cov = {}; for (const s of segs) for (const w in s.d) cov[w] = (cov[w] || 0) + 1;
  const main = Object.keys(cov).filter(w => cov[w] >= 0.3 * segs.length);
  const mss = main.filter(w => w.startsWith('MS')), prints = main.filter(w => w.startsWith('Printing'));
  const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  for (const s of segs) { s.ms = mean(mss.filter(w => w in s.d).map(w => s.d[w])); s.pr = mean(prints.filter(w => w in s.d).map(w => s.d[w])); }
  return { TR, segs, main, mss, prints, cov };
};
// word-weighted mean of a score over a list of segments
window.VR_wmean = (S, f) => { let a = 0, b = 0; for (const s of S) { const x = f(s); if (x == null) continue; a += x * s.n; b += s.n; } return b ? +(a / b).toFixed(3) : null; };

// VR_pair(R): add s.mm = mean distance between the main manuscripts themselves (how fluid the text is),
// beside s.ms = mean distance of the manuscripts from Vilna. Run after VR_run: await VR_pair(R).
window.VR_pair = async (R) => {
  const db = await new Promise(ok => { const r = indexedDB.open('censor-pilot'); r.onsuccess = () => ok(r.result); });
  const FIN = w => w.replace(/[ךםןףץ]/g, c => 'כמנפצ'['ךםןףץ'.indexOf(c)]);
  const toks = s => (s || '').replace(/[\[\]]/g, '').replace(/[.,:;!?(){}<>\-–—*|]/g, ' ').split(/\s+/).filter(Boolean);
  const bare = w => FIN(w.replace(/[׳״"'’`?]/g, ''));
  const sk1 = w => { const a = bare(w); return a.length > 1 ? a[0] + a.slice(1).replace(/[ויא]/g, '') : a; };
  const prep = T => T.map(w => [sk1(w), /[׳'’]$/.test(w)]);
  const eq = (a, b) => a[0] === b[0] || (a[1] && (a[0].length >= 2 || a[0] === 'ר') && b[0].startsWith(a[0])) || (b[1] && (b[0].length >= 2 || b[0] === 'ר') && a[0].startsWith(b[0]));
  const lcs = (X, Y) => { const m = Y.length; let p = new Uint16Array(m + 1), c = new Uint16Array(m + 1);
    for (let i = 1; i <= X.length; i++) { for (let j = 1; j <= m; j++) c[j] = eq(X[i - 1], Y[j - 1]) ? p[j - 1] + 1 : Math.max(p[j], c[j - 1]); [p, c] = [c, p]; c.fill(0); } return p[m]; };
  const range = IDBKeyRange.bound(R.TR + '|', R.TR + '|\uffff');
  const vals = await new Promise(ok => { const t = db.transaction('seg'); const st = t.objectStore('seg'); const q = st.getAll(range), k = st.getAllKeys(range);
    t.oncomplete = () => ok(k.result.map((x, i) => [x, q.result[i]])); });
  const byRef = new Map(vals.map(([k, v]) => [k.split('|').slice(1).join(':'), v]));
  for (const s of R.segs) { const v = byRef.get(s.ref); const vil = v.find(x => x[0].includes('וילנא')); const nC = vil[1].length;
    const T = {}; for (const [w, c] of v) if (R.mss.includes(w) && w in s.d) T[w] = prep(toks(c.slice(0, nC).join(' ')));
    const ws = Object.keys(T), ds = [];
    for (let a = 0; a < ws.length; a++) for (let b = a + 1; b < ws.length; b++) { const A = T[ws[a]], B = T[ws[b]]; if (A.length + B.length) ds.push(1 - 2 * lcs(A, B) / (A.length + B.length)); }
    s.mm = ds.length ? ds.reduce((x, y) => x + y) / ds.length : null; }
  return R;
};
