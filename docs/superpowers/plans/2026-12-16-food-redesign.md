# Food redesign implementation plan

**Spec:** `docs/superpowers/specs/2026-12-16-food-redesign-design.md`. Everything is in `index.html` (single file); `sw.js` gets a VERSION bump.

## Global constraints

- `LSK`, `S = {meta, days, wk}`, backup copy/restore stay unchanged. New fields are optional: `meal.fb`, `my[].fb`, `meta.tg.fb` (default 30 via `DEF_META`/`fixMeta`).
- Colour tiles only, inside `.cx`, using CSS copied from `design/style.css` (`.grid3`, `.srch`, `.btn-icon.ink`, `.btn-soft.warn`, `.macros`).
- Don't touch Today, Train or Progress. Settings gets only one new target field (Fibre g).

## Tasks

1. **Data:** `DEF_META.tg.fb=30`. `totals()` adds `fb` and `nofb` (meals with no `fb`). `setPortion` scales `fb`. Trim `TPL` to the basics, keeping the ids the guide uses (`b1,l2,s1,s2,d2,s3`), each with `fb`. Remove `MCAT`/`UI.fcat`.
2. **Food tab** `vFood()`: `.cx` header with day arrows and settings, Food tile and Protein tile (`cxBar`/`cxRing`/`cxBadge`), a `.macros` card, Recent chips (`data-recent`, `#repeatY`), Add food, Logged list sorted by time (`data-meal` keeps the original index). `render()` treats food like today/train; `fdAfter()` animates bars and rings.
3. **Add food sheet** `shFood()`: `.srch` field `#fq`, portion seg (`data-mult`), `foodRows()` = logged history deduped by name (newest first) + My meals + basics, or search results with a "+ New" row. Rows log on tap (`data-fpick`). The Edit toggle removes My meals with a second tap.
4. **New meal** (`UI.fView="new"`): `UI.nm` state, name, Paste (`parseMacros(text)`), Whole pot (portions stepper / weight), Save to My meals, five fields, live `#nmOne`, log button `#nmLog`.
5. **Meal sheet** `shMeal()`: summary, stepper and seg (existing `data-mx`/`data-mset`), editable fields `data-mf`, Done, Save as my meal (replaces a meal with the same name), Delete.
6. **Settings:** Fibre g target. **sw.js:** VERSION bump.
7. **Verify:** `parseMacros` cases in node; in the browser, load a pre-change backup, restore it, check Food, Today and Progress render, log, edit and delete, then copy the backup and check it still holds the same keys.

## Review focus

- A logged meal with `x≠1` tapped again in Add food: portion multiplies, the name keeps "×".
- Old meals with no `t` and no `fb` (render, sort, fibre note).
- Beer logged from any path still sets `d.alc`.
- New meal with kcal only and no name logs as "Quick add".
- Paste text with ingredient lines ("30 g whey protein") before the totals.
