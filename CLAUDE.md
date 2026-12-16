# Aleks Fit

Personal fitness PWA (training, food, progress). One user, on iPhone, installed to the home screen.

## Hard rules (never break)

- **Storage key:** `localStorage` key `aleks-fit-v2` (`LSK` in `index.html`) never changes.
- **Data shape:** `S = {meta, days, wk}` never changes. Don't rename, remove or restructure existing fields. New optional fields are allowed only if old data without them still loads (add defaults in `DEF_META` / `fixMeta()` / `day()`).
- **Backups:** the backup format is `JSON.stringify(S)` (Settings > Copy backup). Restore accepts any object with `meta`, `days` and `wk`. Every old backup must always restore. Don't change the copy or restore code in a way that breaks this.
- **Engine and program logic:** don't change the training engine or program (`DAYS`, `LIB`, rotation, phases, `rxFor`, `suggest`, `hint`, `e1rm`, progression, scoring, cycle/week logic) without my explicit approval. Ask first and explain the change.
- **No pushing:** don't `git push` to GitHub until I say so. A push to `main` deploys to GitHub Pages straight away, and my phone gets it.

## Stack

- Vanilla JS, HTML and CSS in a single `index.html`. No frameworks, no npm, no build step, no extra JS/CSS files.
- `sw.js`: offline cache (stale-while-revalidate). Bump `VERSION` when shipping changes.
- `manifest.webmanifest` and `icons/`: home screen install.
- `aleks-fit-ui` in localStorage holds UI preferences only (theme). It is separate from the data.

## Design ("Colour tiles", from mockup C)

The source of truth is `design/style-guide.html` and its stylesheet `design/style.css` (with `design/ui.js` for the guide's icons, rings and tab bar). They are committed, so they use sample numbers only: never put personal data in `design/`. Every screen uses only the tokens and components defined there. If something new is needed, add it to the style guide first, then use it.

- **Look:** light and airy by default, with a matching dark theme (Auto / Light / Dark in Settings, stored in `aleks-fit-ui`). Light: page `#F7F7F8`, cards `#FFFFFF`, ink `#16181D`. Dark: page `#000000`, cards `#1A1B1F`, ink `#F4F4F6`.
- **Four domain colours, each with a tile background, ink and accent:** Food (peach), Protein (lilac), Water (sky), Train (mint). A colour always means its domain. Don't use them for decoration.
- **Status:** goal met = Train green. Over target or out of range = Food ink (orange-red). No other status colours.
- **Primary button:** ink-filled (black in light, white in dark). Domain accents are for progress, not buttons.
- **Type:** rounded system font (`ui-rounded`, falling back to `-apple-system`). No web fonts. Big, heavy, rounded numbers carry the screen. Use the type scale from the style guide only, and sentence case everywhere (no all-caps labels).
- **Shapes:** tiles radius 28, cards 24, controls 16, pills fully round. Tiles are coloured blocks with no shadow. White cards hold neutral content.
- **Progress:** rings and bars fill as you log. A ring past 100% draws a second, darker lap. A goal that is reached gets a small "Hit"/"Done" badge that pops in once. Respect `prefers-reduced-motion`.
- **Icons:** inline SVG only (24px grid, 2.2 stroke, round caps). No emoji.
- **Words:** the calories tile is called "Food" (not "Eat"). Name things the way the user would.
- Touch targets at least 44px. Inputs at least 16px font size so iOS Safari doesn't zoom.
- Respect safe areas (notch, home indicator) and the on-screen keyboard.
- Use CSS variables for every colour. Don't hard-code new colours.
- `mockups/` holds design mockups with personal data. Mockups link to `../design/style.css`. It is excluded in `.git/info/exclude`: never commit, deploy or publish it. When a design moves into the app, its CSS is copied into `index.html` (the app stays a single file).

## How we work

- One screen at a time (Today, Train, Food, Progress, or a single sheet). Finish and check it before starting the next.
- Keep changes small and scoped to that screen. Don't refactor or restyle other screens along the way.
- Before calling a change done, check that existing data in `aleks-fit-v2` still loads and that a backup copied before the change still restores.

## How to work with me

- Before any task, interview me first. Ask about my goal, motivation and context (Mom Test style: ask about real past behaviour, not hypotheticals). Ask a few questions at a time, and build only after I've answered.
- Tell me what kind of input you want: either "I'll suggest options, you pick", or "here are areas you may not have considered". Use the second for anything new to me (data, security, iPhone quirks, UX edge cases).
- Mockup first, then build. One screen per session.
