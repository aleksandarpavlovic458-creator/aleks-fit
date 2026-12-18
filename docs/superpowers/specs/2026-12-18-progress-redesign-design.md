# Progress redesign (Colour tiles)

Mockup: `mockups/progress-c.html` (not committed).

## Why

Progress is opened to answer one question: *over the past week or so, are my metrics improving?* It is also the summary of everything tracked, and the place to find the current plan. Weight is logged every morning; waist is rarely measured. Estimated 1RM isn't looked at: the best set actually done (e.g. 80 kg × 5) means more.

## Goals

- The top of the page answers "is this week going well?" at a glance.
- Weight trend is the main body metric; resting HR, sleep, steps and energy show the change against your usual.
- Strength shows the best set per main lift, not 1RM.
- Bloodwork shows the latest values with anything out of range flagged.
- A read-only "Your plan" card links to where each part is changed.

## Non-goals (separate sessions)

- Bloodwork import from a PDF via Claude, with Claude's notes per marker.
- Uploading a new training plan as a CSV (changes the program: needs explicit approval first).
- Apple Health / Garmin import into the morning check-in.
- A "last session" view on the Train tab.

## Constraints

- No change to the score, `insight()`, `e1rm`, `weekStats`, streaks or any engine logic. Only how results are shown.
- No data shape change. Storage key and backups untouched.
- Only Progress changes (plus copying the new style guide pieces into `index.html`).

## Approaches (picked: A)

- **A. "This week" first, one scroll.** *Picked:* the top answers the question without taps.
- B. Segmented Body / Training / Health: needs three taps to see everything.
- C. One scorecard list: compact, but loses the tiles and looks unlike the other screens.

## Layout, top to bottom

1. **Header:** "Progress", "Week of 14 December, day 5 of 7", settings button.
2. **Summary card:** the existing weekly sentence (`insight()`), split into what happened and "Next: …", and the week score (`score()`) as a big number.
3. **This week:** a 2×2 grid of domain tiles for the calendar week (Mon–Sun, same as Today):
   - **Train (mint):** gym x / target (big), BJJ and zone 2 with progress dots, cardio minutes. "Done" badge when gym hits target.
   - **Protein (lilac):** ring of protein days / days logged; average g a day; "usually N" = average over the previous 4 weeks.
   - **Food (peach):** days on calorie target / days logged, bar, average kcal a day.
   - **Water (sky):** average L a day (days with water logged), "usually N", filling glass.
4. **Body:** weight card (7-day average, change and kg a week over the range, 4 weeks / 12 weeks / 6 months, chart with dots and an ink trend line, tap or drag shows the day). Then trend rows for resting HR, sleep, steps and energy: 7-day average plus the change against the previous 4 weeks, as an arrow. Green when better, Food ink when worse, grey "steady" inside the existing thresholds (the same ones `highlights()` uses). Alcohol-free streak row. Waist shows only if logged in the last 4 weeks.
5. **Strength:** one row per main lift that has sets (squat, bench, deadlift, weighted pull-up, overhead press, trap-bar deadlift): best set weight × reps, the date, and the best set 4 weeks ago for comparison. A "Best" badge when the all-time best set was done this week.
6. **Bloodwork:** the latest date; a 3-column grid of markers (value, range), out of range in Food ink; "All results" (existing table) and "Add results" (existing form and import code), restyled.
7. **Your plan:** rows for Daily targets (opens Settings), Training (rotation and cycle/week; opens Train), Supplements (opens the supplements sheet).
8. **More** (folded): resting HR chart, hard sets per muscle this week, last 8 weeks table, test weeks.

## "Best set" (my call, check it)

The heaviest weight lifted for the lift; on a tie, the set with more reps. Weighted pull-ups use the added weight. 1RM stays only inside test weeks.

## What goes away

- The 1RM list, the per-exercise dropdown and its chart.
- The 14-day water bar chart (replaced by the Water tile).
- The "This week" table (replaced by the tiles).
- The Improving / Steady / Needs attention groups (replaced by arrows on each row).

## Style guide additions

- **Trend value (`.delta`):** a big value with a small change line under it (arrow + text), green / Food ink / grey.
- **Folding card (`details.more`):** a card whose title row opens it, with a chevron that turns.
- **Simple table (`.tbl`):** rows with hairlines, for More.
- **Charts:** a weight chart in a card, with ink trend line, muted dots and grid, and day labels.
