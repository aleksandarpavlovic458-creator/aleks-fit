# Aleks Fit Health: iPhone Shortcut setup

This Shortcut reads three numbers from Apple Health (which Garmin fills), copies them, and shows a notification. Then in Aleks Fit you open the check-in and tap **Paste from Health**.

| Number | What the Shortcut reads |
|---|---|
| Steps | Yesterday, midnight to midnight |
| Sleep | Last night, sleep stages added up, awake time left out |
| Resting HR | The latest value Garmin wrote |

Weight and energy stay typed by hand.

Time needed: about 30 minutes, once. Written for iOS 27. If a menu name on your phone is a little different, the closest match is the right one. Each step says what to look for.

---

## Before you start: 5 things about the Shortcuts editor

1. **Adding an action:** at the bottom of the editor there's a search box (**Search Actions**). Tap it, type the name in **bold** from the step, and tap the matching result. The new action appears at the **bottom** of your list.
2. **Blue words are buttons.** Inside an action, the blue (or highlighted) words are settings. Tap one to change it.
3. **Using an earlier result:** when a step says "pick **Today start**", tap the blue setting. A list of earlier results appears, either above the keyboard or under **Select Variable**. Tap the one with that name.
4. **Renaming a result:** a step may say "rename the result to **X**". Every action makes a result, shown as a small rounded label. To rename one, tap that label wherever it's used further down, or long-press the action and look for **Rename**, then type the new name. If you can't find Rename, skip it. Renaming only makes it easier to find the right result later. The default names are given in each step too.
5. **Moving or deleting:** press and hold an action, then drag it. To delete, swipe it left, or tap the **ⓧ** on it.

Tip: build one part at a time (A, B, C...) and tap **▶** to run it as you go. Part 2 explains how to read the result.

---

## Part 1: Build the Shortcut

### Start a new Shortcut

1. Open **Shortcuts** (white and pink/blue icon). If you can't find it, swipe down on the home screen and search "Shortcuts".
2. Tap the **Shortcuts** tab at the bottom.
3. Tap **+** at the top right. An empty editor opens.
4. Tap the name at the top (it says *New Shortcut*), choose **Rename**, type `Aleks Fit Health`, and tap **Done** on the keyboard.

✅ **You should see:** an empty editor called *Aleks Fit Health*, with the search box at the bottom.

---

### A. Today's and yesterday's midnight (3 actions)

The steps total has to run from midnight to midnight, so first the Shortcut works out those two times.

**A1.** Search **Date** and tap the one called just **Date**.
✅ The action reads **Date: Current Date**. Leave it.

**A2.** Search **Adjust Date** and add it.
- It reads something like **Add 0 seconds to Date**. Tap the first blue word (**Add**). A list appears with *Add, Subtract, Get Start of Minute, Hour, Day...* Tap **Get Start of Day**.
- ✅ It now reads **Get Start of Day of Date**, where *Date* is the result of A1.
- Rename its result (*Adjusted Date*) to **Today start**.

**A3.** Search **Adjust Date** again and add a second one.
- Tap the first blue word (**Add**) and choose **Subtract**.
- Tap the number and type `1`. Tap the unit (*seconds*) and choose **days**.
- Tap the date at the end (it probably says *Adjusted Date* or *Today start*) and make sure it's **Today start** from A2.
- ✅ It reads **Subtract 1 days from Today start**.
- Rename its result to **Yesterday start**.

---

### B. Steps from yesterday (4 actions)

**B1.** Search **Find Health Samples** and add it.
- ✅ It reads **Find All Health Samples where...** with a **Type** row.
- Tap the **Type** value and choose **Steps**. It may also be called *Step Count*.
- Tap **Add Filter**. A new row appears. Tap its first word and choose **Start Date**. Tap the middle word and choose **is after**. Tap the last part and pick **Yesterday start**.
- Tap **Add Filter** again: **Start Date** / **is before** / **Today start**.
- Tap **Add Filter** again: **Source** / **is** / tap the last part, and a list of apps appears. Choose **Connect** (Garmin Connect). This matters: your iPhone also counts steps, and without this filter they'd be counted twice.
- At the top of the filters, if it says **Any** of the following, tap it and change it to **All**.
- Leave **Sort by** and **Limit** off.
- ✅ Four rows: Type is Steps · Start Date is after Yesterday start · Start Date is before Today start · Source is Connect.

> **No "is after" / "is before"?** Use one filter instead: **Start Date** / **is between** / **Yesterday start** and **Today start**.
> **No "Connect" in the Source list?** Garmin hasn't written steps to Health with that name. Open the **Health** app, then **Browse**, **Activity**, **Steps**, scroll to the bottom, and tap **Data Sources & Access** to see what Garmin is called there. Pick that name.

**B2.** Search **Get Details of Health Samples** and add it.
- Tap the blue detail word and choose **Value**.
- ✅ It reads **Get Value from Health Samples**.

**B3.** Search **Calculate Statistics** and add it.
- Tap the blue word and choose **Sum**.
- ✅ It reads **Sum of Values**.

**B4.** Search **Round Number** and add it.
- ✅ It reads **Round Statistics to Ones Place**. If it says another place, tap it and choose **Ones Place**.
- Rename its result (*Rounded Number*) to **Steps**.

---

### C. Last night's sleep (7 actions)

Health stores sleep in pieces, one per stage. The Shortcut measures each piece in minutes and adds them up.

**C1.** Search **Find Health Samples** and add it.
- **Type:** choose **Sleep** (it may be called *Sleep Analysis*).
- **Add Filter:** **Start Date** / **is in the last** / type `14` and choose **hours**.
- **Add Filter:** **Source** / **is** / **Connect**.
- **Add Filter:** **Value** / **is not** / **Awake**.
- **Add Filter:** **Value** / **is not** / **In Bed**.
- Make sure it says **All** of the following.
- ✅ Five rows: Type is Sleep · Start Date is in the last 14 hours · Source is Connect · Value is not Awake · Value is not In Bed.

> **No "Value" filter for sleep?** Leave those two out for now. In Part 2 you'll check whether the total is too high.

**C2.** Search **Repeat with Each** and add it.
- ✅ It shows **Repeat with each item in Health Samples**, then **End Repeat** below it. *Health Samples* must be the result of **C1**. If it shows something else, tap it and pick the C1 result.

**C3 to C5 go *inside* the repeat block, between "Repeat with each" and "End Repeat".** New actions land at the bottom, below End Repeat. After adding each one, press and hold it and drag it up until it sits indented inside the block.

**C3.** Search **Get Details of Health Samples** and add it. Move it inside the repeat.
- Detail: **Start Date**. Input: tap it and choose **Repeat Item**.
- ✅ **Get Start Date from Repeat Item**, indented.

**C4.** Search **Get Details of Health Samples** again. Move it inside, below C3.
- Detail: **End Date**. Input: **Repeat Item**.
- ✅ **Get End Date from Repeat Item**, indented.

**C5.** Search **Get Time Between Dates** and add it. Move it inside, below C4.
- It reads **Get time between [date] and [date] in [unit]**.
- First date: pick **Start Date** (result of C3). Second date: pick **End Date** (result of C4). Unit: **Minutes**.
- ✅ **Get time between Start Date and End Date in Minutes**, indented.

**C6.** Below **End Repeat** (outside the block), search **Calculate Statistics** and add it.
- Choose **Sum**. Input: tap it and choose **Repeat Results**.
- ✅ **Sum of Repeat Results**.

**C7.** Search **Round Number** and add it, **Ones Place**.
- Rename its result to **Sleep minutes**.

> If the sum comes out negative (like -432), that's fine. The app ignores the minus sign.

---

### D. Resting HR (2 actions)

**D1.** Search **Find Health Samples** and add it.
- **Type:** **Resting Heart Rate**.
- **Add Filter:** **Start Date** / **is in the last** / `1` **days**.
- **Add Filter:** **Source** / **is** / **Connect**.
- Turn on **Sort by**, then choose **Start Date** and **Latest First**.
- Turn on **Limit** and set **Get 1 Health Sample**.
- ✅ Type is Resting Heart Rate · Start Date is in the last 1 days · Source is Connect · sorted Latest First · Limit 1.

**D2.** Search **Get Details of Health Samples** and add it.
- Detail: **Value**. Input: the result of **D1**.
- Rename its result to **RHR**.

---

### E. Date, text, copy, notification (4 actions)

**E1.** Search **Format Date** and add it.
- Input: tap the date and pick **Date** (result of **A1**, the current date).
- Tap **Show More** (or the arrow) on the action.
- **Date Format:** choose **Custom**. In the **Format String** box, type exactly `yyyy-MM-dd`, with a lowercase y and d and a capital M.
- **Time Format:** **None**.
- ✅ Under the box, the example shows today's date like `2026-12-19`.

**E2.** Search **Text** and add the action called just **Text**.
- Tap inside its big box and type the lines below. Where you see [**something**], don't type the brackets. Insert the result with that name instead: tap where it goes, then tap the result in the row above the keyboard. If it isn't there, tap **Select Variable** and choose it.

  ```
  Aleks Fit Health
  date: [Formatted Date]
  steps: [Steps]
  sleep_min: [Sleep minutes]
  rhr: [RHR]
  ```

- The first line must say exactly `Aleks Fit Health`. That's how the app recognises it.
- Each `key: ` has a colon and a space, then the inserted result.
- ✅ Five lines. Lines 2 to 5 each end with a rounded result label, not typed text.

**E3.** Search **Copy to Clipboard** and add it.
- ✅ **Copy Text to clipboard**, where *Text* is the result of E2.

**E4.** Search **Show Notification** and add it.
- Tap the message text and replace it with: `Sleep [Sleep minutes] min · RHR [RHR] · Steps [Steps]. Open Aleks Fit and tap Paste from Health.`, inserting the three results as in E2.
- Tap **Show More** and set **Title** to `Check-in ready`.

Tap **Done** at the top right.

---

### Check your list

From top to bottom you should have **21 lines** (End Repeat counts as one):

1. Date
2. Adjust Date: Get Start of Day → *Today start*
3. Adjust Date: Subtract 1 days → *Yesterday start*
4. Find Health Samples: Steps, between the two dates, Source Connect
5. Get Details of Health Samples: Value
6. Calculate Statistics: Sum
7. Round Number → *Steps*
8. Find Health Samples: Sleep, last 14 hours, Source Connect, not Awake, not In Bed
9. Repeat with Each
10. … Get Details: Start Date *(indented)*
11. … Get Details: End Date *(indented)*
12. … Get Time Between Dates, Minutes *(indented)*
13. End Repeat
14. Calculate Statistics: Sum of Repeat Results
15. Round Number → *Sleep minutes*
16. Find Health Samples: Resting Heart Rate, latest 1, Source Connect
17. Get Details of Health Samples: Value → *RHR*
18. Format Date: yyyy-MM-dd
19. Text (the five lines)
20. Copy to Clipboard
21. Show Notification

---

## Part 2: Test it

Do this in the morning, after Garmin has synced, so all three numbers exist.

1. With the phone **unlocked**, open the Shortcut and tap **▶** at the bottom right.
2. **The first run asks for Health access.** A screen lists the types the Shortcut wants to read. Tap **Turn On All** (or turn on Steps, Sleep and Resting Heart Rate), then **Allow**. The 8:05 automation can't do this for you, so this manual run is required.
3. A notification appears: *Check-in ready: Sleep 432 min · RHR 54 · Steps 9412...*
4. **Compare with your watch:**

| Number in the notification | Should match | If it doesn't |
|---|---|---|
| **Steps** | Yesterday's steps on the watch or in Garmin Connect | About **double**: the *Source is Connect* filter (B1) is missing or set wrong. **0 or blank**: Garmin hasn't synced, or the dates in A2/A3 are wrong. |
| **Sleep min** ÷ 60 | Last night's sleep on the watch (432 min = 7 h 12 min) | **Too high**: the *Value is not Awake / In Bed* filters (C1) are missing. **0**: check C3 to C5 are indented inside the repeat. |
| **RHR** | Today's resting HR on the watch | **Blank**: Garmin hasn't sent it yet. Open Garmin Connect, wait a minute, run again. |

5. **Test the app:** open **Aleks Fit**, then the check-in, then tap **Paste from Health**. A small **Paste** bubble appears just above the button. Tap it. The three fields fill in, and the line under the button says what was filled.

**Seeing what the Shortcut actually copied:** open the **Notes** app, tap a new note, long-press and **Paste**. You'll see the five lines. If the app says "No Health numbers on your clipboard", check the first line says exactly `Aleks Fit Health`.

---

## Part 3: Home screen button

1. Open the Shortcut in the editor.
2. Tap its name at the top, then **Add to Home Screen**.
3. Tap **Add**.
4. Move the new icon next to Aleks Fit.

You'll use it on mornings when the automation ran while the phone was still locked.

---

## Part 4: Run it every morning at 8:05

1. In Shortcuts, tap the **Automation** tab at the bottom.
2. Tap **+** at the top right (or **New Automation** if it's your first).
3. Scroll and tap **Time of Day**.
4. Set the time to **8:05** and choose **Daily**.
5. Choose **Run Immediately**, not *Run After Confirmation*.
6. Turn **Notify When Run** off, because the Shortcut shows its own notification.
7. Tap **Next**, tap **Aleks Fit Health** in the list, and you're done.

✅ The Automation tab now shows **At 8:05, daily → Aleks Fit Health**.

---

## Your morning, once set up

1. 8:00, alarm. **Unlock your phone** (Face ID is enough).
2. 8:05, the *Check-in ready* notification arrives.
3. Open **Aleks Fit**, open the check-in, tap **Paste from Health**, tap **Paste**.
4. Type your weight, tap energy, and tap **Save**.

If the notification shows blanks, your phone was locked or Garmin hadn't synced. Open Garmin Connect, tap the home-screen Shortcut, and paste again.

---

## Things iPhone does that you should know

- **The Paste bubble.** Every time Aleks Fit reads the clipboard, iOS shows a small *Paste* bubble you must tap. It's an iOS rule for web apps and can't be turned off. If you miss it, the app says "Paste was blocked". Just tap Paste from Health again.
- **Locked phone means no Health data.** iOS locks Health data while the phone is locked. If you're still locked at 8:05, the Shortcut finds nothing, but the notification still reminds you. If this happens a lot, move the automation to a later time.
- **Garmin syncs late.** Garmin sends data to Health only after the watch syncs to Garmin Connect. Opening Garmin Connect forces a sync.
- **Yesterday's copy.** If the clipboard still holds yesterday's numbers, the app refuses them and tells you to run the Shortcut again. Nothing wrong gets saved.
- **Something else copied.** Copying anything after 8:05 replaces the Health numbers. Run the Shortcut again from the home screen.
- **Number formats.** iOS may write `9.412` or `9,412` depending on your region settings. The app reads both, and works out whether sleep is in minutes, hours or seconds.
- **Tapping the notification** opens the Shortcuts app, not Aleks Fit. iOS can't open a home-screen web app from a Shortcut.

## What the app accepts (reference)

The first line is `Aleks Fit Health`, then `key: value` lines:

- `date` (`yyyy-MM-dd`)
- `steps`
- `sleep` or `sleep_min` (minutes, hours, seconds, `7h 12m` or `7:12`)
- `rhr` (also `resting hr`)

Values outside sensible ranges are skipped and named in the status line: steps 1-100,000, sleep 1-16 h, resting HR 30-120.
