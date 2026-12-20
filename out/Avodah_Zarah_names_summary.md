# Sage names that differ between the witnesses: Avodah Zarah (pilot, 20-Dec-2026)

Data: AlHaTorah's manuscript readings (Friedberg Project), the same 2,136 segments as the censorship pilot.
Script: `scripts/names.js` (run in a shas.alhatorah.org tab; the readings are in the browser's IndexedDB).

## Method

- A "name unit" is a title (ר׳ / רבי / רב / רבן / מר) + a name from a list of about 160 sages + up to two "בר X".
  Some names count without a title (אביי, רבא, רבה, רבינא, שמואל, עולא, לוי, אמימר …). Acronyms ריב״ל, ר״ל, ר״ש,
  ר״מ, ר״נ … and א״ר are read; an abbreviated name ("נחמ׳", "רב׳") matches every name that it can stand for.
  A manuscript "ר׳" matches both רב and רבי.
- Each witness is aligned to Vilna, unit by unit (LCS). Where Vilna has a name and the witness has a name in the
  same place, the pair is sorted into: **name** (another sage), **title** (רב X ~ רבי X), **short** (רב נחמן ~
  רב נחמן בר יצחק), **spelling** (בתירא ~ בתירה), **rav-alone** (one side is only "רב": the name was dropped or the
  statement is given to Rav; not decided).

## Result

Vilna has 2,217 name units in the tractate. For the five main witnesses:

| witness | names read | same | another sage | rate | rav-alone | short form | title |
|---|---:|---:|---:|---:|---:|---:|---:|
| MS Munich 95 | 1,598 | 1,418 | 120 | 7.5% | 36 | 20 | 4 |
| MS JTS 15 | 1,755 | 1,602 | 104 | 5.9% | 29 | 13 | 4 |
| MS Paris 1337 | 1,747 | 1,603 | 92 | 5.3% | 25 | 11 | 6 |
| Pesaro print | 2,067 | 2,010 | 34 | 1.6% | 7 | 5 | 7 |
| Venice print | 2,049 | 1,994 | 31 | 1.5% | 8 | 4 | 7 |

So in about one name of 15–20 a manuscript names another sage than Vilna; 210 of the 2,136 segments have at least
one such place. The rate is an upper bound: some "another sage" rows are still abbreviations or spellings
(see Limits).

Most frequent pairs (places / readings; main witnesses):

| pair | places | readings |
|---|---:|---:|
| רבא ~ רבה | 18 | 39 |
| ר׳ אליעזר ~ ר׳ אלעזר | 10 | 21 |
| רב פפא ~ רב פפי | 7 | 10 |
| רבא ~ רבינא | 3 | 4 |
| רבא ~ אבא | 3 | 3 |
| אביי ~ רב אשי | 2 | 4 |
| ר׳ יוחנן ~ ריש לקיש (Venice and Pesaro) | 2 | 4 |
| ר׳ חנינא ~ ר׳ חנניה | 2 | 3 |
| ר׳ אסי ~ ר׳ יוסי | 2 | 3 |
| ר׳ ישמעאל ~ ר׳ שמעון | 2 | 2 |
| 1 place each: ר׳ יוחנן ~ ר׳ ירמיה (58b), אמימר ~ ר׳ אבין (4b), ר׳ חנינא ~ ר׳ ירמיה (35a), אביי ~ ר׳ יהושע (43b), ר׳ אמי ~ ר׳ אסי (73b) | | |

Places where Vilna's name differs from all of the manuscripts and the prints (3 witnesses or more):

- 5b:2: Vilna "רבה", the 3 manuscripts and both prints "רבא".
- 32b:4: Vilna "רבי אלעזר", the others "רבי אליעזר".
- 39a:2: Vilna "רב נחמן בר אבא", the others "רב חנן בר רבא".

## Observations

1. **רבה ~ רבא is the largest single confusion**: about a fifth of all the name changes, in every manuscript and
   in both prints. This agrees with what is known (the two names differ by one final letter).
2. **אליעזר ~ אלעזר** is second, and the prints (Pesaro 8 readings) change it more than the manuscripts.
3. **פפא ~ פפי**: JTS 15 and Paris 1337 have "רב פפי" in 4 of the 7 places where Vilna has "רב פפא".
4. Munich 95 differs most (7.5%); JTS 15 and Paris 1337 are near each other (5–6%).
5. Pairs that are not one-letter changes (ר׳ יוחנן ~ ר׳ ירמיה; אביי ~ רב אשי; אמימר ~ ר׳ אבין) are the ones
   that may change the history of a statement; there are about 25 such places in the tractate.

## Limits

- One tractate; 2,136 segments. The rates are against Vilna, not against an original.
- The name list is by hand (about 160 names); a sage not on it is not seen.
- Some rows in "another sage" are still abbreviations or spellings that the rules do not catch: "אלע׳" (Eliezer or
  Elazar), "אושעי׳ ~ הושעיא", "יהוד׳ בר בתיר". Read the pair before using it.
- "rav-alone" rows are not decided: either the witness gives the statement to Rav, or it lost the name after "רב".
- This was the first run; `names_4_tractates_summary.md` has the figures of the fixed script. The rows of this run
  were kept locally (`out/Avodah_Zarah_names.csv`, not in the repository, because it quotes the manuscripts; 965 rows, all witnesses including the Genizah fragments: name
  468, complex 229, rav-alone 141, short 65, title 32, spelling 30). The table above counts the five main witnesses
  only. "complex" = more than one name on one side of the same difference; not sorted further.
