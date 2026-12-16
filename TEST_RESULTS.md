# Test results — starfish-bd

Run #653, 2026-12-16 (14:00 slot, Asia/Dhaka). All results real, from the commands below.

## Unit tests — `node tests/run-tests.js`

49/49 passed. Covers: fact/species/feature/protect/quiz data integrity and bilingual completeness, record-status counts (4 Bay of Bengal / 4 regional), search (EN, Bangla, scientific) and status filters, identify scoring incl. ties and error cases, quiz grading, Bengali digit conversion, sighting-log validation (bad species/date, future date, empty place, count bounds) and log stats.

## Headless-Chrome smoke — `node tests/smoke.mjs`

38/38 passed (19 checks at 1280px + 19 at 390px, raw CDP against `file://`):
title, 6 tabs, 6 fact cards, no horizontal overflow, 8 species cards, search "linckia" → 1, regional filter → 4, identify empty-state message, many-arms + long-spines → Crown-of-thorns, 4 protect cards, empty sighting rejected, valid sighting saved with stats, 32 quiz options, quiz score 1/8 after one correct answer, Bangla toggle (সমুদ্র-তারা) with Bengali digits, no overflow in Bangla, 0 console/page errors, 0 network requests.

Repair note: the first smoke run failed 6 checks because the adapted harness still contained seahorse-bd strings (status value, feature ids, expected names); the harness was fixed and re-ran green with no app changes.
