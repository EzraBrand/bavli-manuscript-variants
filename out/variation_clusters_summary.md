# Where do the witnesses differ most? Variation by passage, chapter and kind of text (20-Dec-2026)

Data: AlHaTorah's manuscript readings (Friedberg Project) for Berakhot, Shabbat, Avodah Zarah and Bava Metzia:
11,953 segments with at least two main manuscripts, 311,900 words of Vilna. Script: `scripts/variants.js`.

## Method

For each segment and each witness, the **distance** is 1 − 2·LCS / (words of A + words of B), on word skeletons: the
inner ו, י, א are dropped, final letters are made normal, and an abbreviation (a word with ׳) matches the word it
begins (ר׳ = רבי). 0 = the same words in the same order; 1 = no word shared. Spelling and abbreviation are so mostly
left out; a changed word, an added or dropped word and a change of order count.

Two measures per segment:

- **V–ms**: the mean distance of the main manuscripts from Vilna (how far the printed text is from the manuscripts).
- **ms–ms**: the mean distance between the main manuscripts themselves (how fluid the text was before print).

"Main manuscripts" are those that cover at least 30% of the tractate: Berakhot: Munich 95, Oxford 366, Paris 671,
Florence 7; Shabbat: Munich 95, Oxford 366, Vatican 108; Avodah Zarah: Munich 95, JTS 15, Paris 1337; Bava Metzia:
Munich 95, Florence 89, Hamburg 165, Escorial, Vatican 115, Vatican 117. All averages are weighted by the words of
Vilna. A distance of 0.2–0.3 is normal here: it holds the many small differences of any two medieval copies.

The segment kinds are found by simple rules: *mishnah* (from מתני׳ to גמ׳), *baraita/citation* (a segment with ת״ר,
תניא, תנן, מיתיבי, ת״ש …), *named* (a segment with a sage's name or title), *anonymous* (none of these). *Story* is a
segment with מעשה, ההוא גברא, איקלע, הוה קאזיל and the like. The rules are rough: a segment can hold more than one
kind.

## 1. By tractate

| tractate | V–ms | ms–ms | windows of 10 segments: median ms–ms | top 10% above |
|---|---:|---:|---:|---:|
| Berakhot | 0.281 | 0.299 | 0.289 | 0.360 |
| Bava Metzia | 0.208 | 0.236 | 0.230 | 0.292 |
| Avodah Zarah | 0.228 | 0.230 | 0.227 | 0.285 |
| Shabbat | 0.197 | 0.214 | 0.210 | 0.273 |

Berakhot is the most fluid tractate, as in the name count (`names_4_tractates_summary.md`). In three tractates the
manuscripts differ from each other more than from Vilna (ms–ms > V–ms): Vilna stands in the middle of the
manuscript tradition. Avodah Zarah is the exception (equal), because of the censorship.

## 2. By kind of text (V–ms / ms–ms)

| kind | Berakhot | Shabbat | Avodah Zarah | Bava Metzia |
|---|---|---|---|---|
| mishnah | 0.186 / 0.205 | 0.166 / 0.180 | **0.226** / 0.198 | 0.182 / 0.212 |
| baraita/citation | 0.265 / 0.287 | 0.188 / 0.202 | 0.218 / 0.216 | 0.196 / 0.215 |
| named | 0.286 / 0.302 | 0.197 / 0.216 | 0.226 / 0.235 | 0.211 / 0.241 |
| anonymous | 0.294 / 0.316 | 0.222 / 0.240 | 0.239 / 0.239 | 0.222 / 0.249 |
| story | 0.300 / 0.313 | 0.199 / 0.231 | 0.212 / 0.216 | 0.215 / 0.256 |

1. **The mishnah is the most stable layer in every tractate**, and the anonymous discussion is the least stable
   (ms–ms higher than in the named segments in all four tractates). The order mishnah < baraita < named <
   anonymous is the same in Berakhot, Shabbat and Bava Metzia. This agrees with the view that the anonymous layer
   (the stam) stayed open to change longer. But the gaps are small (0.01–0.025) and the kinds are found by rough
   rules, so this is a lead, not a result.
2. **Avodah Zarah's mishnah is the one place where Vilna is further from the manuscripts than they are from each
   other** (0.226 against 0.198): the mishnayot of this tractate are full of עובדי כוכבים for גוים, the censors'
   change (see `Avodah_Zarah_summary.md`).
3. **Stories are not more fluid than the rest** in Berakhot, Shabbat and Avodah Zarah; in Bava Metzia a little.

## 3. By chapter (V–ms / ms–ms)

- **Berakhot:** chapters 1–7 between 0.245 and 0.278 / 0.272–0.304; **chapters 8–9 (51b–64a) 0.332 / 0.365 and
  0.337 / 0.331**. Chapter 9 (הרואה) holds the long aggadic units: the dream book (55a–57b), the blessings on
  sights, the morning blessings.
- **Bava Metzia:** chapters 2 (אלו מציאות, 0.246 / 0.246), 6, 7, 9 and 10 higher (ms–ms 0.25–0.28); chapters 1, 3
  and 8 lowest (0.201–0.217).
- **Shabbat:** flat (ms–ms 0.16–0.26); the lowest is chapter 10 (המצניע), 0.164; the highest chapters 4, 20, 23
  (about 0.25).
- **Avodah Zarah:** flat (0.207–0.242).

## 4. The most fluid passages (10 segments, by ms–ms)

| tractate | passage | ms–ms | V–ms | begins |
|---|---|---:|---:|---|
| Berakhot | 56a:7–56a:18 | 0.564 | 0.525 | Bar Hedya the dream interpreter: אקרינן זיתים יהיו לך |
| Berakhot | 53b:5–53b:16 | 0.518 | 0.402 | the blessing on the lamp at Havdalah |
| Berakhot | 53a:16–53a:26 | 0.475 | 0.378 | the same sugya |
| Berakhot | 59b:1–59b:11 | 0.464 | 0.372 | ת״ר הרואה חמה בתקופתה |
| Berakhot | 20a:10–20b:9 | 0.460 | 0.391 | the mishnah נשים ועבדים וקטנים and its gemara |
| Avodah Zarah | 2b:10–3a:1 | 0.440 | 0.376 | the nations before God in the time to come (מלכות פרס) |
| Shabbat | 140b:5–140b:14 | 0.409 | 0.311 | ואמר רב חסדא: R. Ḥisda's sayings on thrift |
| Avodah Zarah | 18a:15–18b:8 | 0.394 | 0.321 | R. Meir rescues his wife's sister (the story of Beruriah's sister) |
| Bava Metzia | 85b:14–86a:8 | 0.371 | 0.300 | Samuel Yarḥina'ah, Rabbi's physician; the death of Rabbah bar Naḥmani |
| Bava Metzia | 104b:15–105a:7 | 0.371 | 0.318 | השתא דאמרינן פלגא מלוה |
| Shabbat | 47b:11–48a:8 | 0.348 | 0.220 | ת״ש דאמר ר׳ זירא |
| Shabbat | 67a:1–67a:10 | 0.339 | 0.332 | the charms against fever (לאשתא תילתא) |

Most are aggadah and folk lore (dreams, charms, stories, the eschatological passage), or a sugya whose order the
manuscripts give differently. A sample read by hand (Berakhot 56a, 58a; Bava Metzia 27b) showed real differences of
wording and of order, not script errors. A change of order counts as a large distance, so these passages are where
the manuscripts arrange the text differently, not only where they word it differently.

## 5. Where Vilna stands alone

A segment where the manuscripts agree among themselves but Vilna differs from them (V–ms more than ms–ms by 0.15,
at least 8 words, at least 3 manuscripts): 68 in Berakhot, 69 in Shabbat, 102 in Avodah Zarah, 39 in Bava Metzia. In
about a third of them (42, 26, 22, 17) the Venice print already has Vilna's text: the change came into the printed
text at the start. In the others it came later. Examples:

- Avodah Zarah 26b:11: the manuscripts ארמאי, Venice ארמאי, Vilna עובד כוכבים (censorship after Venice).
- Berakhot 49b:1: the manuscripts מאי כולי האי, Venice and Vilna מאי טעמא עביד מר הכי (a fuller text in print).

Many of the others are edge effects (a word that a manuscript puts in the segment before) and need a look at the
text.

## Limits

- The distance counts changes of order as heavily as changes of words.
- Segment edges differ between witnesses: one segment can show a false distance. The windows of 10 segments mostly
  remove this; single segments need a look.
- The main manuscripts differ from tractate to tractate, and Munich 95 abbreviates more than the others.
- The kinds of text are found by rough rules.
- The scores per segment are in the browser only (the AlHaTorah tab, `window.VR`); they hold no manuscript text and
  can be saved as a CSV.
