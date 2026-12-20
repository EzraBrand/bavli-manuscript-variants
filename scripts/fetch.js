// Censorship pilot: fetch AlHaTorah's manuscript readings of one tractate into IndexedDB 'censor-pilot'.
// Run in a tab of https://shas.alhatorah.org (the data server answers only that origin). Resumable: a segment that
// is stored is passed over. One call at a time, 0.6 s apart (about 1.1 s a call). Progress: window.CJ.
// The readings are AlHaTorah's, by courtesy of the Friedberg Project; keep them for research, do not republish.
// Written 20-Dec-2026.
const TR = 'Avodah Zarah', LAST = 76;          // tractate as in AlHaTorah's URLs (a space, not "_"), last leaf
window.CJ = { done: 0, skipped: 0, amud: '', fails: [], stop: false, finished: false, started: new Date().toISOString() };
const db = await new Promise((ok, err) => { const r = indexedDB.open('censor-pilot', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('seg'); r.onsuccess = () => ok(r.result); r.onerror = err; });
window.CJdb = db;
const put = (k, v) => new Promise((ok, err) => { const t = db.transaction('seg', 'readwrite'); t.objectStore('seg').put(v, k); t.oncomplete = ok; t.onerror = err; });
const has = k => new Promise(ok => { const t = db.transaction('seg'); const q = t.objectStore('seg').count(k); q.onsuccess = () => ok(q.result > 0); });
const sleep = ms => new Promise(z => setTimeout(z, ms));
const B = 'https://dbserver.alhatorah.app/read/special/manuscripts/v1/Bavli/' + TR + '/';
(async () => {
  for (let d = 2; d <= LAST && !CJ.stop; d++) for (const s of ['a', 'b']) {
    const a = d + s; CJ.amud = a; let miss = 0;
    for (let n = 1; n <= 80 && miss < 2 && !CJ.stop; n++) {         // segments until two 404s in a row
      const k = TR + '|' + a + '|' + n;
      if (await has(k)) { CJ.skipped++; continue; }
      let r; try { r = await fetch(B + a + '/' + n); } catch (e) { CJ.fails.push(k + ' ' + e); await sleep(3000); continue; }
      if (r.status === 404) { miss++; await sleep(600); continue; }
      if (!r.ok) { CJ.fails.push(k + ' ' + r.status); await sleep(3000); continue; }
      miss = 0; const j = await r.json();
      // keep: witness name, and its cells (tags removed)
      const v = j.map(w => [w[0].indexName.replace(/^Bavli /, ''), ((w[2] && w[2][0] && w[2][0].he) || '').split('\t').map(c => c.replace(/<[^>]+>/g, '').trim())]);
      await put(k, v); CJ.done++; await sleep(600);
    }
  }
  CJ.finished = true; CJ.ended = new Date().toISOString();
})();
