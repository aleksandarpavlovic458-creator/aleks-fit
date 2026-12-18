# Aleks Fit Health: iPhone Shortcut setup

This Shortcut reads three numbers from Apple Health (which Garmin fills), copies them, and shows a notification. In Aleks Fit, open the check-in and tap **Paste from Health**.

| What | Where it comes from |
|---|---|
| Steps | Yesterday, midnight to midnight |
| Sleep | Last night, all sleep stages added up, awake time left out |
| Resting HR | The latest value Garmin wrote |

Weight and energy stay typed by hand.

Time needed: about 20 minutes, once. You only need the **Shortcuts** app, which comes with the iPhone. If you deleted it, get it back from the App Store.

---

## How the Shortcuts editor works (read this first)

- A Shortcut is a list of **actions** that run from top to bottom.
- To add an action, tap the **search bar at the bottom** ("Search for apps and actions"), type the name, and tap the result. It goes to the end of the list.
- Blue words inside an action are settings. Tap them to change them.
- Each action makes a result, and later actions can use it. To pick a result, tap a blue setting and choose **Select Variable**, then tap the result you want. You can also pick it from the row of suggestions above the keyboard.
- **Rename results so you can tell them apart.** Tap the result name in an action you've placed further down, choose **Rename**, and type the new name. The steps below tell you which ones to rename.
- If something gets added in the wrong place, press and hold it and drag it.

---

## Part 1: Build the Shortcut

Open **Shortcuts**, go to the **Shortcuts** tab, and tap **+** (top right). Tap the name at the top, choose **Rename**, and call it **Aleks Fit Health**.

### A. Work out "yesterday"

1. Add **Date**. It shows *Current Date*. Leave it.
2. Add **Adjust Date**. Tap the blue operation word (it says *Add*) and pick **Get Start of Day**. The input should be *Date* from step 1.
3. Add another **Adjust Date**. Set it to **Subtract 1 days** from the result of step 2 (*Adjusted Date*).
4. Rename the result of step 2 to **Today start** and the result of step 3 to **Yesterday start**.

### B. Steps (yesterday)

5. Add **Find Health Samples**.
   - Tap **Type** and choose **Steps**.
   - Tap **Add Filter**, choose **Start Date**, then **is after**, and pick **Yesterday start**.
   - Tap **Add Filter** again: **Start Date**, **is before**, **Today start**.
   - Tap **Add Filter** again: **Source**, **is**, and pick **Connect** (Garmin). This matters: your iPhone counts steps too, and without this filter the steps would be counted twice.
   - Make sure the filter says **All** of the following are true, not Any.
6. Add **Get Details of Health Samples**. Set the detail to **Value**.
7. Add **Calculate Statistics**. Set it to **Sum** of the result from step 6.
8. Add **Round Number**. Round the result of step 7 to **Ones Place**. Rename the result to **Steps**.

### C. Sleep (last night)

9. Add **Find Health Samples**.
   - **Type:** **Sleep** (it may be listed as *Sleep Analysis*).
   - **Add Filter:** **Start Date**, **is in the last**, **14 hours**.
   - **Add Filter:** **Source**, **is**, **Connect**.
   - **Add Filter:** **Value**, **is not**, **Awake**.
   - **Add Filter:** **Value**, **is not**, **In Bed**.
10. Add **Repeat with Each**. Its input should be the result of step 9 (*Health Samples*). Add the next three actions **inside** the repeat block, between *Repeat with Each* and *End Repeat*. Drag them in if they land outside.
    - 10a. **Get Details of Health Samples**, detail **Start Date**, input **Repeat Item**.
    - 10b. **Get Details of Health Samples**, detail **End Date**, input **Repeat Item**.
    - 10c. **Get Time Between Dates**. Set it to **Minutes**, from the result of 10a to the result of 10b.
11. After *End Repeat*, add **Calculate Statistics**. Set it to **Sum** of **Repeat Results**.
12. Add **Round Number**, **Ones Place**. Rename the result to **Sleep minutes**.

### D. Resting HR (latest)

13. Add **Find Health Samples**.
    - **Type:** **Resting Heart Rate**.
    - **Add Filter:** **Start Date**, **is in the last**, **1 days**.
    - **Add Filter:** **Source**, **is**, **Connect**.
    - Turn on **Sort by**: **Start Date**, **Latest First**. Turn on **Limit** and set it to **1**.
14. Add **Get Details of Health Samples**, detail **Value**. Rename the result to **RHR**.

### E. Copy it and tell you

15. Add **Format Date**. Input: the **Date** from step 1. Set **Date Format** to **Custom**, then type exactly `yyyy-MM-dd` (lowercase y and d, capital M). Turn **Time Format** to **None**.
16. Add **Text**. Type exactly this, inserting the blue results where shown in [brackets]. To insert a result, tap where you want it and pick it from the suggestions above the keyboard, or use **Select Variable**.

    ```
    Aleks Fit Health
    date: [Formatted Date]
    steps: [Steps]
    sleep_min: [Sleep minutes]
    rhr: [RHR]
    ```

    The first line must say `Aleks Fit Health`. That's how the app knows it's the right text.
17. Add **Copy to Clipboard**. Its input should be the **Text** from step 16.
18. Add **Show Notification**. Set the title to `Check-in ready`. For the body, type `Sleep [Sleep minutes] min · RHR [RHR] · Steps [Steps]. Open Aleks Fit and tap Paste from Health.`

Tap **Done**.

---

## Part 2: Test it before you rely on it

1. Open the Shortcut and tap **▶ (Run)** at the bottom right.
2. **The first time, iOS asks for Health access.** Allow it, and turn on **Steps**, **Sleep** and **Resting Heart Rate** (or tap **Turn On All**). The Shortcut won't work from the automation until you've allowed this once by hand.
3. You should see the notification. **Compare each number with your watch:**
   - **Steps** should match yesterday's total on the watch or in Garmin Connect. If it's about double, the **Source is Connect** filter in step 5 is missing.
   - **Sleep minutes** divided by 60 should match Garmin's sleep time. For example, 432 minutes is 7 h 12 min. If it's far too high, check the two **Value is not** filters in step 9. If it's 0, open the Health app and check last night's sleep is there.
   - **RHR** should match today's resting HR on the watch.
4. Open Aleks Fit, open the **check-in**, tap **Paste from Health**, and tap the small **Paste** bubble that iOS shows. The three fields fill in, and the line under the button says what was filled.

If a number is blank: Garmin may not have sent it to Health yet. Open Garmin Connect, let it sync, then run the Shortcut again.

---

## Part 3: Home screen button

In the Shortcut, tap its name at the top, then **Add to Home Screen**, then **Add**. Put it next to Aleks Fit. You'll use it on mornings when the automation ran too early (see below).

---

## Part 4: Run it every morning at 8:05

1. In Shortcuts, go to the **Automation** tab and tap **+** (or **New Automation**).
2. Choose **Time of Day**. Set it to **8:05**, **Daily**.
3. Choose **Run Immediately**, not *Run After Confirmation*. Turn **Notify When Run** off, because the Shortcut shows its own notification.
4. Tap **Next**, pick **Aleks Fit Health**, and tap **Done**.

---

## Things iPhone does that you should know

- **The "Paste" bubble.** Every time Aleks Fit reads the clipboard, iOS shows a small *Paste* bubble you have to tap. It's an iOS safety rule for web apps and can't be turned off. If you tap away from it, the app says "Paste was blocked". Just tap Paste from Health again.
- **Locked phone = no Health data.** iOS locks Health data while the phone is locked. If your phone is still locked at 8:05, for example you stopped the alarm from the lock screen and didn't unlock, the Shortcut may find nothing. The notification still reminds you, but the numbers are blank. Unlock, tap the home screen button from Part 3, then paste. If this happens most mornings, move the automation to a time when you've usually unlocked your phone.
- **Garmin syncs a bit late.** Garmin sends data to Health only after the watch syncs to Garmin Connect. Opening Garmin Connect forces a sync.
- **Yesterday's copy.** If the clipboard still holds yesterday's numbers, the app refuses them and tells you to run the Shortcut again. Nothing wrong gets saved.
- **Something else copied.** If you copy anything else after 8:05, it replaces the Health numbers. Run the Shortcut again from the home screen.
- **Number formats.** iOS may write `9.412` or `9,412` depending on your region settings. The app reads both. Sleep can be in minutes, hours or seconds. The app works out which from the size of the number.
- **Tapping the notification** opens the Shortcuts app, not Aleks Fit. iOS can't open a home-screen web app from a Shortcut, so open Aleks Fit yourself.

## What the app accepts

The app looks for a first line `Aleks Fit Health`, then `key: value` lines:

- `date` (`yyyy-MM-dd`)
- `steps`
- `sleep` or `sleep_min` (minutes, hours, seconds, `7h 12m` or `7:12`)
- `rhr` (also accepted: `resting hr`)

Values outside sensible ranges are skipped and named in the status line: steps 1-100,000, sleep 1-16 h, resting HR 30-120.
