# Censorship changes in the printed Bavli: a pilot on Avodah Zarah

20-Dec-2026. A list of the places where the Vilna Talmud differs from the uncensored prints and the manuscripts in
the words that the censors changed (גוי → עובד כוכבים, עבודה זרה → עבודת כוכבים, משומד → מומר, ישו הנוצרי omitted …),
made from the manuscript readings in AlHaTorah's Bavli reader (`shas.alhatorah.org`, panel "כתבי יד", by courtesy of the
Friedberg Project / Hachi Garsinan).

## Result

`out/Avodah_Zarah_censorship.csv`: **717 changes** in 2,136 segments (50,291 words of Vilna). Summary:
`out/Avodah_Zarah_summary.md`.

| pattern (Venice 1520 → Vilna) | changes |
|---|---:|
| גוי → עובד כוכבים | 215 |
| גוים → עובדי כוכבים | 99 |
| עבודה זרה → עבודת כוכבים | 74 |
| ע״ז → עבודת כוכבים | 60 |
| נכרי → עובד כוכבים | 54 |
| (and about 40 more patterns) | |

- 705 words replaced, 3 omitted in Vilna, 9 added in Vilna. The omissions include the two mentions of Jesus in the
  story of R. Eliezer and Jacob of Kefar Sekhania (AlHaTorah 17a:1–2), and "יום נוצרי" → "יום א׳" (6a:8).
- At least one manuscript has the Venice reading in 84% of the changes; the Pesaro print (1509–16) agrees with
  Venice in 86%. So the change is in Vilna (the censored tradition), not in Venice.
- Precision: a random sample of 20 rows was 20 real changes of censorship. Three rows read by hand were not, and
  are left out (listed in `scripts/process.py`: "אדום" as the colour red; a spelling).

Columns: `ref` (AlHaTorah's segment number, the same as Sefaria's; see the notes below), `kind`, `venice_1520`, `vilna`, `pattern`,
`pesaro_1509` (Venice / Vilna / other), `mss_with_venice`, `mss_with_vilna`, `n_mss`, `context` (Vilna words around
the change), `alhatorah` (link to the page).

`out/Avodah_Zarah_other_long.csv`: 46 other differences of 4 or more words between Vilna and Venice that have no
term of the censorship. Mostly Vilna's additions from glosses and acronyms written out; not read one by one.

## Method

1. `scripts/fetch.js`, run in a tab of `shas.alhatorah.org` (AlHaTorah's data server answers only that origin):
   every segment of the tractate from
   `https://dbserver.alhatorah.app/read/special/manuscripts/v1/Bavli/Avodah Zarah/<daf>/<segment>`, into the
   browser's IndexedDB. 2,136 segments; the first part one call at a time (about 1.1 s a call), the rest three at a
   time with no pause (about 10 page sides a minute). Witnesses in Avodah Zarah: MSS Munich 95, JTS 15, Paris 1337,
   Genizah and other fragments where there are; the Pesaro, Venice and Vilna prints.
2. `scripts/compare.js`, in the same tab: for each segment, a word-level diff of Vilna against Venice (skeletons:
   no inner ו/י/א, final letters normal, ם = ן at the end, an abbreviation with ׳ matches the word it starts, an
   acronym matches the initials of the words it stands for). A difference is kept when a word on either side is in
   the term list (with the prefixes ו ה ל ב מ ש ד כ), or when it is 4 words or more. For each difference: does Pesaro
   have the Venice reading, and which manuscripts have it.
3. The result was downloaded as one JSON file (`raw/Avodah_Zarah_changes.json`, git-ignored; it holds short readings
   of the transcriptions) and turned into the CSV and the summary by `scripts/process.py`.

The browser pane blocks the AlHaTorah tab from calling a local server, framing a local page, or opening one in a new
window (that replaced the tab), so a download is the way out.

Note (20-Dec-2026): the rules found here are already known. Hillel Gershuni's list for Avodah Zarah
(daf-yomi.com, item 8026) describes the same patterns; this pilot adds the counts and the manuscript support.

## Limits

- One tractate. Avodah Zarah is the most censored; other tractates will have fewer changes and other patterns
  (Sanhedrin and Gittin for the Jesus passages, Berakhot for "מינים").
- The baseline is the Venice print. Where Venice itself was already changed, or where Vilna restored an old reading,
  the list cannot see it. A change that does not touch a term (a sentence rewritten) is in the "other long" file only
  if it is 4 words or more.
- The readings are AlHaTorah's transcriptions (Friedberg Project). Their terms of use for bulk download were not
  checked; the fetch was one tractate, for research. Publish counts, references and short words, not the
  transcriptions.
- AlHaTorah's segment numbers are Sefaria's (the Steinsaltz segments): of 761 places in Avodah Zarah, 755 have the same number, checked 22-Dec-2026. The other six are on two page sides that open with a chapter heading (2a and 62a), which AlHaTorah counts as a segment, so its number is one higher there. So the lists can be joined with Sefaria-based data by number.

## Run again

In a tab of `https://shas.alhatorah.org`: paste `scripts/fetch.js` (set `TR` and `LAST`), wait for `CJ.finished`,
paste `scripts/compare.js`, run `CJanalyze` on the rows of the tractate, save the result as
`raw/<Tractate>_changes.json`, then `py -3.13 -I scripts\process.py "<Tractate>"`.
