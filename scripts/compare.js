// Censorship pilot: compare the Vilna print with the Venice print (and Pesaro, and the manuscripts) in the
// AlHaTorah manuscript readings. Run in a tab of https://shas.alhatorah.org (paste into the console, or through the
// browser tool), after fetch.js has filled IndexedDB 'censor-pilot'. Defines CJall(), CJanalyze(rows).
// Written 20-Dec-2026.
window.CJall = async () => new Promise(ok => { const t = CJdb.transaction('seg'); const st = t.objectStore('seg');
  const ks = st.getAllKeys(), vs = st.getAll(); t.oncomplete = () => ok(ks.result.map((k, i) => [k, vs.result[i]])); });
const FIN = w => w.replace(/[ךםןףץ]/g, c => 'כמנפצ'['ךםןףץ'.indexOf(c)]);
const toks = s => (s || '').replace(/[\[\]]/g, '').replace(/[.,:;!?(){}<>\-–—]/g, ' ').split(/\s+/).filter(Boolean);
const bare = w => FIN(w.replace(/[׳״"'’`]/g, ''));
// skeleton of a word: no inner/final ו י א, final letters normal; a final ן counts as ם (עידיהן = עידיהם)
const sk1 = w => { let a = bare(w); a = a.length > 1 ? a[0] + a.slice(1).replace(/[ויא]/g, '') : a; return /ן$/.test(w) ? a.replace(/נ$/, 'מ') : a; };
const abbr = w => /[׳'’]$/.test(w);
const weq = (a, b) => { const A = sk1(a), B = sk1(b); if (A === B) return true;
  if (abbr(a) && B.startsWith(A)) return true; if (abbr(b) && A.startsWith(B)) return true; return false; };
const acro = w => /[״"]/.test(w);
const acroEq = (x, y) => { if (!x.length || !x.every(acro)) return false; const letters = bare(x.join(''));
  const ini = y.map(w => bare(w)[0] || '').join(''); return letters === ini || letters.slice(1) === ini.slice(1); };
function wdiff(x, y) { const n = x.length, m = y.length; const D = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = weq(x[i], y[j]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const runs = []; let i = 0, j = 0, cur = null; const flush = () => { if (cur) { runs.push(cur); cur = null; } };
  while (i < n || j < m) { if (i < n && j < m && weq(x[i], y[j])) { flush(); i++; j++; }
    else if (j < m && (i >= n || D[i][j + 1] >= D[i + 1][j])) { (cur = cur || { xi: i, x: [], y: [] }).y.push(y[j]); j++; }
    else { (cur = cur || { xi: i, x: [], y: [] }).x.push(x[i]); i++; } }
  flush(); return runs; }
const contains = (hay, needle) => { if (!needle.length) return true;
  outer: for (let i = 0; i + needle.length <= hay.length; i++) { for (let k = 0; k < needle.length; k++) if (!weq(hay[i + k], needle[k])) continue outer; return true; } return false; };
// terms of the censorship: Vilna's replacements, and the words that they replaced (with prefixes ו ה ל ב מ ש ד כ)
const VT = ['עובד', 'עובדי', 'עובדת', 'כוכבים', 'ומזלות', 'עכום', 'עכומ', 'עכומז', 'עכו', 'כותי', 'כותים', 'כותית', 'כותאי',
  'כותאה', 'כנעני', 'כנענים', 'כנענית', 'ארמאי', 'ארמאה', 'צדוקי', 'צדוקים', 'מין', 'מינים', 'מינין', 'מינא', 'מינאי', 'מינות',
  'אומות', 'אומה', 'ישמעאלי', 'ישמעאלים', 'עממין', 'אפיקורוס', 'אפיקורסים'];
const ET = ['גוי', 'גוים', 'גויים', 'גויה', 'גויות', 'גויא', 'נכרי', 'נכרים', 'נכרית', 'נכריה', 'נוכרי', 'נוכרים', 'נוכרית', 'ישו',
  'נוצרי', 'נוצרים', 'נצרי', 'נצרים', 'רומי', 'רומאי', 'רומים', 'רומאים', 'אדום', 'אדומי', 'עבודה', 'עבודת', 'זרה', 'סטדא',
  'פנדירא', 'פנטירי', 'שמד', 'משומד', 'משומדים'];
const TERMSET = new Set([...VT, ...ET].map(FIN));
const root = w => { let x = bare(w); for (let k = 0; k <= 2; k++) { if (TERMSET.has(x)) return x;
  if (/^[והלבמשדכ]/.test(x) && x.length > 2) x = x.slice(1); else break; } return null; };
const pat = ws => ws.map(root).filter(Boolean).join(' ') || (ws.length ? '…' : '∅');
window.CJanalyze = (rows) => {
  const out = []; let segs = 0, words = 0;
  for (const [k, v] of rows) {
    const vil = v.find(x => x[0].includes('וילנא')), ven = v.find(x => x[0].includes('ונציה')), pes = v.find(x => x[0].includes('פיזרו'));
    if (!vil || !ven) continue;
    const mss = v.filter(x => x[0].startsWith('MS'));
    const VW = toks(vil[1].join(' ')), EW = toks(ven[1].join(' ')), PW = pes ? toks(pes[1].join(' ')) : null;
    const MW = mss.map(m => [m[0].replace('MS ', ''), toks(m[1].join(' '))]);
    segs++; words += VW.length;
    for (const r of wdiff(VW, EW)) {
      if (acroEq(r.x, r.y) || acroEq(r.y, r.x)) continue;
      const term = r.x.some(w => root(w)) || r.y.some(w => root(w));
      if (!term && Math.max(r.x.length, r.y.length) < 4) continue;
      const withVenice = arr => r.y.length ? contains(arr, r.y) : !contains(arr, r.x);
      out.push({ ref: k.split('|').slice(1).join(':'), kind: !r.x.length ? 'omitted in Vilna' : !r.y.length ? 'added in Vilna' : 'changed', term,
        venice: r.y.join(' '), vilna: r.x.join(' '), pattern: pat(r.y) + ' → ' + pat(r.x),
        pesaro: PW == null ? '' : (withVenice(PW) ? 'Venice' : (r.x.length && contains(PW, r.x) ? 'Vilna' : 'other')),
        msVenice: MW.filter(m => withVenice(m[1])).map(m => m[0]).join('; '),
        msVilna: MW.filter(m => r.x.length && contains(m[1], r.x) && !withVenice(m[1])).map(m => m[0]).join('; '), nms: MW.length,
        before: VW.slice(Math.max(0, r.xi - 4), r.xi).join(' '), after: VW.slice(r.xi + r.x.length, r.xi + r.x.length + 4).join(' ') });
    }
  }
  return { segs, words, out };
};
