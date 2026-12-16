# Starfish BD — সমুদ্র-তারা

An offline, bilingual (English / বাংলা) field guide to the sea stars of the Bay of Bengal and the Bangladesh coast, including the shallows of Saint Martin's Island, Bangladesh's only coral island.

**Live site:** https://fahad3235.github.io/starfish-bd/
**Repository:** https://github.com/fahad3235/starfish-bd

## The problem

Starfish are a highlight of a Saint Martin's Island trip, but visitors rarely know what they are looking at, which species are actually recorded from the Bay of Bengal, or that collecting marine life there is banned and lifting a sea star can kill it. This guide answers those questions offline, in English and Bangla.

## Features

- **Guide** — 6 source-labelled fact cards (arms, two stomachs, eyespots, regeneration, Saint Martin's echinoderms).
- **Species** — 8 sea stars with EN/Bangla/scientific search and a record-status filter. Labelling is honest: 4 species are recorded from the Bay of Bengal in cited sources (Harvard MCZ specimen, Bell 1889, WoRMS, Sastry 2005); 4 are Indo-Pacific regional species whose Bangladesh presence is unconfirmed, and the cards say so.
- **Identify** — tick observed features (arm count, spines, colour, shape, habitat) to get the closest match, with ties shown.
- **Protect** — 4 cards: don't lift sea stars, Saint Martin's collection ban, crown-of-thorns safety, dried-curios trade.
- **My Sightings** — localStorage log with validation (future dates rejected, count 1–999), stats, JSON export, typed-DELETE erase.
- **Quiz** — 8 bilingual questions with a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests, works from `file://`.

## Stack

Vanilla HTML/CSS/JavaScript. No build step, no dependencies, no backend. `js/core.js` holds the data and pure logic (also loadable in Node for tests); `js/app.js` renders the UI.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/starfish-bd.git
cd starfish-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Testing

```bash
node tests/run-tests.js   # 49 unit tests over core data/logic
node tests/smoke.mjs      # headless-Chrome smoke at 1280px and 390px (needs a Playwright chromium_headless_shell in ~/.cache/ms-playwright)
```

See `TEST_RESULTS.md` for the recorded results of the shipping run.

## Environment variables

None. No secrets, no API keys, no analytics.

## Deployment

Static site — GitHub Pages from the `main` branch root. Any static host works.

## Limitations

- Species coverage is a field-guide selection, not a complete checklist; Bangladesh sea-star records are sparse in published sources, which is exactly why regional species are labelled unconfirmed.
- The Identify tool matches on a small feature set and is not a substitute for expert identification.
- Sightings are stored only in the visitor's browser; there is no sync or sharing backend.
- Facts were checked on 2026-12-16 against Ocean Conservancy, ThoughtCo, the World Asteroidea Database (WoRMS), Sastry (2005) and Saint Martin environmental studies; ranges are shown where sources give ranges.

## Status

PUBLISHED_AND_VERIFIED — run #653 of the Muse Project Factory (2026-12-16, 14:00 slot, Asia/Dhaka).
