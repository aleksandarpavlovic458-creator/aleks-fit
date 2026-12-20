# Check-in: Paste from Health

Mockup: `mockups/checkin-health.html` (not committed).

> **Removed on 2026-12-20.** Building the Shortcut was too much setup for three numbers that are easy to type. The real need (remembering the check-in) is met by a daily 8:05 iOS reminder. The check-in sheet keeps its Colour tiles restyle.

## Why

The morning check-in itself isn't a chore; the problem is remembering to do it every day. Garmin syncs steps, sleep and resting HR to Apple Health (checked: all three are there and match the watch). Weight comes from a plain scale and stays typed. So: a morning nudge that also fetches the three Garmin numbers, and a one-tap paste in the check-in sheet.

## Goals

- At 8:05 every morning (alarm is at 8:00) an iOS Shortcut automation reads yesterday's steps, last night's sleep and the latest resting HR from Health, copies them, and shows a notification. The notification is the reminder.
- The check-in sheet gets a "Paste from Health" button that fills steps, sleep and resting HR. Weight, waist and energy stay manual.
- The check-in sheet moves to the Colour tiles style (it was still in the old look).

## Non-goals

- Weight from Health (no smart scale).
- Garmin's or Apple's sleep score (only duration is stored).
- Opening the app from the notification (iOS can't open a home-screen web app from a Shortcut).
- Any other screen.

## Constraints

- No data shape change: fills only the existing `days[date].ci.steps`, `ci.sleep` (decimal hours) and `ci.rhr`. Storage key and backups untouched.
- No server, no native code: the clipboard is the only bridge. A URL from Shortcuts opens Safari, whose storage is separate from the home-screen app, so a link-based import would land in the wrong place.
- iOS shows its own "Paste" bubble each time a web app reads the clipboard. Can't be avoided.
- iOS locks Health data while the phone is locked, so an 8:05 run on a locked phone may find nothing. The notification still reminds; a home-screen copy of the Shortcut re-runs it after unlocking.

## Approaches (picked: A)

- **A. Morning automation + Paste button.** *Picked:* fixes remembering and typing.
- B. Reminder only, no app change: fixes remembering, keeps typing.
- C. Paste button, Shortcut run by hand: saves typing, doesn't help remembering.

## Clipboard format (written by the Shortcut)

```
Aleks Fit Health
date: 2026-06-01
steps: 8412
sleep_min: 432
rhr: 58
```

Parsing is forgiving, because Shortcuts formats numbers by the phone's region:
- Keys are case-insensitive; `sleep`, `sleep_min`, `rhr`, `resting hr` accepted.
- Thousands separators (`8,412`, `8.412`, `8 412`) are read as grouping.
- Sleep: a number up to 24 is hours, up to 1440 is minutes, more is seconds; `7h 12m` and `7:12` also work.
- Blank or 0 means "not in Health yet".
- Sanity ranges: steps 1-100,000, sleep 1-16 h, resting HR 30-120. Outside them the value is skipped and named.

## Behaviour in the sheet

- No "Aleks Fit Health" header and no recognised key: "No Health numbers on your clipboard. Run the Aleks Fit Shortcut first."
- `date` not the sheet's day: nothing filled, "That copy is from <date>. Run the Shortcut again, then paste."
- Otherwise each found value overwrites that field (you tapped Paste on purpose) and is saved like a typed value. The status line lists what was filled and what was missing.
- Clipboard read refused or unavailable: "Paste was blocked. Type the numbers in."
- Status line is muted when everything filled, Food ink otherwise.

## Left to the builder

Exact copy wording, and the Shortcut guide (written: `docs/health-shortcut.md`), written for someone who has never built a Shortcut, including a test step comparing each number with the watch before turning on the automation.
