# Official Indian anime dubs: Hindi, Tamil and Telugu

Every anime with an **official Hindi, Tamil or Telugu dub** in India, the platform that carries it, and the source that confirms it. Popular shows checked and found **without** a Hindi dub are included too, so "no" is an answer, not a gap.

Maintained by **[AniLumi](https://anilumi.in/hindi-dub)**, which tracks official Indian anime dubs and re-checks them every week. Browse the same data with posters, prices and how to switch the audio at **[anilumi.in/hindi-dub](https://anilumi.in/hindi-dub)** (Tamil: [anilumi.in/tamil-dub](https://anilumi.in/tamil-dub), Telugu: [anilumi.in/telugu-dub](https://anilumi.in/telugu-dub)).

Also on [Kaggle](https://www.kaggle.com/datasets/harshlariya98/official-indian-anime-dubs-hindi-tamil-telugu) and [Hugging Face](https://huggingface.co/datasets/harshlariya/official-indian-anime-dubs). This GitHub copy is the one rebuilt every week.

## Files

| File | What's in it |
|---|---|
| [`data/dubs.csv`](data/dubs.csv) | One row per anime and language |
| [`data/dubs.json`](data/dubs.json) | The same rows as JSON |
| [`data/meta.json`](data/meta.json) | Check dates and counts |

## Columns

| Column | Meaning |
|---|---|
| `anime_slug` | Kitsu slug (`attack-on-titan`); also the AniLumi URL path |
| `title` | Common English or romaji title |
| `language` | `Hindi`, `Tamil` or `Telugu` |
| `status` | `official_dub`, or `none_found` (checked on the platforms that carry the show in India; Hindi only) |
| `confidence` | `high` (two or more independent sources, or the platform's own page) or `medium` (one source) |
| `platforms` | Where it streams or airs with that audio, with the seasons covered, e.g. `Crunchyroll (Season 1-3)` |
| `platform_urls` | Links to the platform pages or announcements that confirm it |
| `sources` | Further sources (licensor announcements, Indian anime news) |
| `checked` | Date the entry was last checked (YYYY-MM-DD) |
| `anilumi_page` | The show's page on AniLumi |

## How entries are checked

A dub counts only when the platform's own India page lists the audio, the licensor announces it, or Indian anime news reports it with a source. Fan wikis, fan lists and unofficial uploads never count, because a wrong "yes, it's in Hindi" costs more trust than a missing title. Full method: [anilumi.in/how-we-check](https://anilumi.in/how-we-check).

## Updates

The data comes from AniLumi's source files ([`hindi-dubs.json`](https://github.com/lariyaharsh88/anilumi/blob/main/data/hindi-dubs.json), [`regional-dubs.json`](https://github.com/lariyaharsh88/anilumi/blob/main/data/regional-dubs.json)) and is rebuilt every Monday by [`.github/workflows/update.yml`](.github/workflows/update.yml). To rebuild by hand: `node scripts/build.mjs`.

Spotted a wrong or missing dub? Open an issue with a source link.

## Licence and credit

The data is licensed under [CC BY 4.0](LICENSE). Use it in articles, apps, videos and research; just credit **"AniLumi (anilumi.in)"** with a link to **https://anilumi.in/hindi-dub**.

Suggested citation:

> AniLumi. *Official Indian anime dubs (Hindi, Tamil, Telugu).* https://anilumi.in/hindi-dub, accessed [date].
