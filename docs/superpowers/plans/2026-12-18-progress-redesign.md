# Progress redesign implementation plan

**Spec:** `docs/superpowers/specs/2026-12-18-progress-redesign-design.md`. All in `index.html`; `sw.js` VERSION bump.

## Global constraints

- `score()`, `insight()`, `weekStats()`, `e1rm`, `streak()`, `testResults()` and the highlight thresholds are untouched. Display only.
- No data shape change. `LSK` and backup/restore are untouched.
- Only Progress (plus the shared `lineChart`/`chartHover`, used only by Progress) changes. The Colour tiles CSS (`.delta`, `details.fold`, `.tbl`, `.chart`) is copied from `design/style.css` under `.cx`.

## Tasks

1. **Shell:** `render()` treats `stats` like today/train/food (no old `hdr`, `cx-on`, a `tabAfter()` that also animates `data-h`). Add icons `heart`, `moon`, `steps` to `ICONS`.
2. **`vStats()`:** header, summary card (split `insight()` at "Next: ", `score(ws)`), This week tiles (`weekStats(ws)`; averages "usually" over the 28 days before `ws`), Body (`weightCard()` restyled, `trendRows()` using the same `m()` thresholds as the old `highlights()`), Strength (`bestSets()`), Bloodwork (`bloodCard()` restyled, keeping ids `bOpen`, `bSave`, `bD`, `b_*`), Your plan, More (`details.fold#moreD`).
3. **Remove** the old `highlights()`, `waterCard()`, `spark()`, the 1RM list, `statSel` and `data-lift`.
4. **`lineChart`** restyled to `.chart` classes.
5. **Verify:** restore the old backup with workouts, check vStats renders with empty data, partial data and full data, the weight range buttons, More open/close, the add-results form, and that Today, Train and Food still render.

## Review focus

- Empty app (no check-ins, no workouts, no food): every section shows a friendly empty state, with no NaN or "undefined".
- Mid-week: day N of 7, with only the days logged counted.
- Weighted pull-ups stored with weight 0 or blank: skipped, no crash.
- Blood entry missing some markers: only present markers shown.
- Before `ALC_START`: no alcohol row.
