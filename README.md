# Bavli manuscript variants: counts from AlHaTorah's manuscript readings

Studies of how the Vilna Talmud differs from the manuscripts and the early prints, made from the manuscript
readings that AlHaTorah shows in its Bavli reader (`shas.alhatorah.org`, panel "כתבי יד"). The readings are the
transcriptions of the **Friedberg Jewish Manuscript Society (Hachi Garsinan)**, shown on AlHaTorah by courtesy of the
Friedberg Project. This repository holds the scripts, the counts and the summaries; it does **not** hold the
transcriptions. Read a reading on AlHaTorah, through the link in each row.

December 2026, Ezra Brand, with Claude (Anthropic) doing the programming.

## 1. Sage names: which sage do the witnesses name? (four tractates)

Berakhot, Shabbat, Avodah Zarah and Bava Metzia: 12,334 segments, 15,613 sage names in Vilna. Each witness is
aligned with Vilna, and every place where it names a different sage is listed.

| tractate | manuscripts: another sage | early prints: another sage |
|---|---:|---:|
| Berakhot | 8.8% | 1.5% |
| Shabbat | 6.8% | 2.5% |
| Avodah Zarah | 5.7% | 1.8% |
| Bava Metzia | 5.3% | 1.3% |

"Early prints" are the printed editions before Vilna that AlHaTorah has (Venice 1520–23 in every tractate, and
Soncino, Pesaro, Faro or an Italian incunabulum), each compared with Vilna. Main findings: רבה ~ רבא is the
largest confusion in every tractate (10–27% of the changes), then אליעזר ~ אלעזר and אסי ~ אשי; the direction of
רבה ~ רבא differs by tractate (Berakhot leans one way, Shabbat and Bava Metzia the other).

- Summary and method: [`out/names_4_tractates_summary.md`](out/names_4_tractates_summary.md)
- The first run, on Avodah Zarah: [`out/Avodah_Zarah_names_summary.md`](out/Avodah_Zarah_names_summary.md)
- Every difference (11,382 rows: names, kind, link): [`out/Bavli_names_4_tractates_pairs.csv`](out/Bavli_names_4_tractates_pairs.csv)
- Script: [`scripts/names.js`](scripts/names.js)

Earlier work: the רבה/רבא question is old (S. Y. Friedman, *Sinai* 110, 1992; Y. Breuer in *Studies in Rabbinic
Hebrew*), and Joshua Waxman's *Scribal Error* blog and Girsology site read single passages with the same Friedberg
data. A count by witness across whole tractates was not found in print.

## 2. Where the witnesses differ most (four tractates)

A word distance for each segment: of the manuscripts from Vilna, and of the manuscripts from each other. Berakhot is
the most fluid tractate, and its chapters 8–9 the most fluid part of it. The mishnah is the most stable layer and the
anonymous discussion the least, in every tractate (small gaps). The most fluid passages are mostly aggadah: Bar Hedya
the dream interpreter (Berakhot 56a), the charms of Shabbat 67a, the stories of Avodah Zarah 18a and Bava Metzia
85b–86a. 278 segments where the manuscripts agree but Vilna differs; in about a third, Venice already has Vilna's text.

- Summary and method: [`out/variation_clusters_summary.md`](out/variation_clusters_summary.md)
- Script: [`scripts/variants.js`](scripts/variants.js)

## 3. Censorship: Venice 1520 against Vilna (Avodah Zarah)

717 places where Vilna has a censor's word (עובד כוכבים, עבודת כוכבים, מומר, an omission of ישו הנוצרי …) where the
uncensored Venice print has גוי, עבודה זרה, משומד; at least one manuscript agrees with Venice in 84%. The patterns
are known (Hillel Gershuni, daf-yomi.com, item 8026); this adds counts and the manuscript support.

- Details: [`CENSORSHIP.md`](CENSORSHIP.md), [`out/Avodah_Zarah_summary.md`](out/Avodah_Zarah_summary.md)
- Lists: [`out/Avodah_Zarah_censorship.csv`](out/Avodah_Zarah_censorship.csv) (the words are from the Venice and
  Vilna prints), [`out/Avodah_Zarah_other_long.csv`](out/Avodah_Zarah_other_long.csv)

## How to run

AlHaTorah's data server answers only pages of its own site, so the scripts run in the browser:

1. Open a page of `https://shas.alhatorah.org`, open the developer console, paste
   [`scripts/fetch.js`](scripts/fetch.js) and set the tractate. It stores each segment's readings in the browser
   (IndexedDB `censor-pilot`), can be stopped and started again, and fetches a few segments at a time.
2. Paste [`scripts/names.js`](scripts/names.js) and run `await NM_run('Berakhot')`, or
   [`scripts/compare.js`](scripts/compare.js) for the censorship list.
3. Save the result (a JSON or CSV download) and turn it into tables (`scripts/process.py` for the censorship list).

Fetch slowly and only what you need: the data belongs to the Friedberg Project and AlHaTorah.

## Notes

- The segment numbers are Sefaria's (the Steinsaltz segments): of 761 places in Avodah Zarah, 755 have the same number, checked 22-Dec-2026. The other six are on two page sides that open with a chapter heading (2a and 62a), which AlHaTorah counts as a segment, so its number is one higher there.
- The rates are against Vilna, not against an original text, and are an upper bound (see the limits in each summary).
- Code: MIT ([`LICENSE`](LICENSE)). The counts and summaries: CC BY 4.0. The manuscript readings themselves are not
  in this repository and are not covered by these licences.
