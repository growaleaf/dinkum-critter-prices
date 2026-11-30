# Dinkum Critter Sell Price & Dive Location Reference

Static page. Filter the 25 critters by rarity, biome or season, search by name, sort any column, and use the haul calculator to total up the Dinks from a dive run. Haul quantities are kept only in this browser's local storage.

## Data

Parsed from `../source_bloxodes.html` (bloxodes.com, "Dinkum Critters" wiki page, https://bloxodes.com/wiki/dinkum/critters, fetched 2026-11-30, page last updated 2026-11-18) via `../parse.py` into `../parsed.json`, then embedded in `data.js` by `../gen_data.py`.

25 critters across five rarity tiers: Common 7, Uncommon 3, Rare 4, Very Rare 8, Super Rare 3.

## Files

- `index.html` — the page
- `data.js` — the 25 entries' biome/time/season/rarity/sell-price data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source; verify in-game. The haul calculator has no account and no network call — it lives only in this browser's local storage and will not follow you to another device.
