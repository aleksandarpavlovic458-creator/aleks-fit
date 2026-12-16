# Food redesign (Colour tiles)

Mockup: `mockups/food-c.html` (not committed: it holds personal meal names).

## Why

Most meals are home-cooked and new: the macros come from Claude, then get typed in by hand. Ordered meals have fixed macros and repeat. The built-in templates are rarely used. While eating through the day, the two numbers that matter are calories left and protein left. Carbs, fat and fibre are tracked but secondary.

## Goals

- Food tab leads with **kcal left** (Food tile) and **protein to go** (Protein tile with ring).
- Carbs, fat and fibre sit in one neutral card below, smaller.
- Logging a repeat meal takes one tap (Recent chips, or a + in the sheet).
- Entering a new meal is the main path and never more than one tap away.
- Batch cooking: enter the whole pot once, split it by portions or by weight, and reuse the per-portion meal on later days.
- A logged meal can be fixed (numbers, time, portion).

## Non-goals (v1)

- Photo or AI macro lookup inside the app (needs an API key on the phone, costs money, and photo guesses are unreliable for mixed dishes). The "Paste macros from Claude" button is the cheap step towards it.
- Meal categories (Breakfast/Lunch/…): meals get eaten at any time, so the filters go.
- Changes to Today, Train or Progress.

## Approach (picked: A)

- **A. One search box that also creates.** "What did you eat?" searches your meals and the basics. No exact match puts "+ New: <typed name>" at the top, which opens the new-meal form with the name filled in. *Picked.*
- B. Tabs (New / Saved / Quick): you must choose a tab before knowing whether the meal is saved.
- C. Two buttons on the Food tab: more buttons on the main screen, and search is split from create.

## Screens

**Food tab:** header with day arrows · Food tile (kcal left, bar, "x of y"; over → "N over" badge, goal marker on the bar) · Protein tile (ring, g to go; at goal within 10 g → "Hit" badge, which is the same rule as Today) · card with Carbs / Fat / Fibre (thin bars; over target = Food ink; fibre shows "≥" plus a note when some meals today have no fibre number) · Recent chips (one tap logs; "Repeat yesterday" first when today is empty) · Add food (ink button) · Logged list grouped Morning / Midday / Evening, each row: name, time, P/C/F(/Fib), kcal.

**Add food sheet:** search field · portion (½, 1×, 1.5×, 2×) · empty query: a "New meal" button, then "Your meals" (logged meals and My meals, last logged first, with Edit to remove My meals by tapping twice), then "Basics". Enter in the search opens New meal when nothing matches exactly · typed query: "+ New: …" row (unless there's an exact match) and the matches.

**New meal (second step of the same sheet, back arrow):** name · Paste macros from Claude · Whole pot switch (by portions: stepper; by weight: pot g and eaten g; live "One portion" line) · Save to My meals switch (on by default; when Whole pot is on, the per-portion version is saved) · kcal, protein, carbs, fat, fibre (fibre optional) · "Log it" / "Log one portion". Quick add goes away: a new meal with only kcal (and protein) and no name logs as "Quick add".

**Meal sheet (tap a logged row):** kcal and macros summary · portion stepper and ½…2× · editable kcal, protein, carbs, fat, fibre and time · Done · Save as my meal · Delete.

## Data (backward compatible)

- Meal entries and My meals get an optional `fb` (fibre, g). Missing means unknown, not 0.
- `DEF_META.tg.fb = 30`; `fixMeta()` already fills missing target keys. Settings > Daily targets gets one Fibre field.
- `totals()` also sums `fb` and counts meals with no fibre. Existing callers ignore the new keys.
- Time edits use the existing `t`. Portion edits use the existing `x` / `setPortion` (which also scales `fb`).
- Whole pot stores only the per-portion meal (no new fields).
- No change to `LSK`, the backup format, or restore.

## Built-in basics

`TPL` shrinks to 15 basics, each with fibre, keeping their old ids (the Guide's sample day uses `b1,l2,s1,s2,d2,s3`): 2 boiled eggs + cucumber, Egg + toast plate, Protein egg wrap, Oats + whey bowl, Protein yogurt, Whey shake + fruit, Chicken rice bowl, Double chicken wraps, Tuna & chickpea salad, Greek salad + grilled chicken, Cottage cheese plate, Apple + almonds, Protein bar, Beer 0.5 L (still marks the day as not alcohol-free), Non-alcoholic beer 0.5 L. Past logs keep their own copy of each meal, so nothing logged changes.

## Paste macros from Claude

Reads the clipboard (iOS shows a one-tap "Paste" bubble). Finds the numbers next to kcal/calories, protein, carbs/carbohydrates, fat and fibre/fiber, and fills the fields. When a value is a range, it takes the middle. Anything it can't read stays empty for you to type in.

## Style guide additions (before building)

- `.grid3`: a three-column grid, used for the macro card and inputs.
- `.srch`: a search field with a leading icon.
- A row of macro stats (label, `t-num` value / goal, thin bar), shown in a card.

## Left to the builder

Exact copy for empty states, how the sheet scrolls back after a chip tap, and the keyboard return key moving between macro fields.
