# Handoff prompt: LMC kiosk → mobile app (continue development)

Copy everything below the line into a new Claude Code session that has both repositories attached:
`kyleleroykelly/todd-center-kiosk` and `kyleleroykelly/LMC-Kiosk-Android`.

---

We're continuing work on turning Lake Michigan College's Todd Center kiosk (a web page on a Clevertouch board) into a mobile app. **Android comes first, and iOS later.** Both Claude and Codex (GPT) have worked on this, so read the repositories before you change anything.

## Read first
- todd-center-kiosk: `README.md`, `CLAUDE.md`, `docs/notes-for-upstream-and-forks.md`, `CHANGELOG.md`
- LMC-Kiosk-Android: `README.md`, `CLAUDE.md`/`AGENTS.md`, `app-web/README.md`, `tools/assemble.mjs`, `tools/smoke-test.mjs`, `.github/workflows/android-apk.yml`, `docs/notes-for-upstream-and-forks.md`

## How the two repositories fit together
- **todd-center-kiosk** holds:
  - the board's web page (`index.html`, `data.js`, `lang.js`)
  - the shared data: the directory, maps, `events.json`/`upcoming.json`, and `events-all.json`/`upcoming-all.json`, which cover every campus and are written by the `OUT_ALL` step in `scripts/fetch-events.mjs` and its two workflows
  - the few `window.IN_APP` hooks in `index.html`

  Its `app/` folder is **legacy**. Don't add Android features there.
- **LMC-Kiosk-Android** holds:
  - the Capacitor 9 Android shell
  - the Android-only web layer, **`app-web/`** (app.js, app.css, app-data.js, app-early.js)
  - the native launch intro ("One LMC" animation: `LaunchIntroView.java` plus `MainActivity` changes)
  - the build

  `tools/assemble.mjs` copies the kiosk into `www/`, then installs `app-web/*` as `www/app/`.
- `index.html` sets `window.IN_APP` only inside Capacitor's native platform, and only then writes in the `app/` scripts. **The board and desktop browsers must never show app features or any "app mode" toggle.** The smoke test checks this.
- `app-web/app.js` wraps these kiosk globals by name: `render`, `renderDetail`, `renderMap`, `renderSearch`, `renderEvents`, `score`, `roomCell`, `progLoad`, `eventRowHTML`, `bindEventRows`, `roomFromLocation`, `progWire`, `showProgKbd`, `ptnEmailQR` and `phoneCard`. It also uses `current`, `stack`, `go`, `back`, `goHome`, `applyStatic`, `fitMaps`, `buildingKey`, `campusOf`, `displayRoom`, `fmtTime`, `BDIR`, `BUILDING_NAME` and `YOU_ARE_HERE`. Renaming any of these in the kiosk breaks the app.

## Branches and current state (as of 2026-12-21)
- **Kiosk:** work on `kyle_dev`, which is the default branch and the GitHub Pages test site. `main` is the finished version, merged by pull request. Every release bumps `KIOSK_VERSION` in `index.html`, adds a `CHANGELOG.md` entry, and starts the commit message with the version. The current version is 2.21.0, plus Codex's doc commit b970dfd.
- **Android:** `dev` is the default branch, and `main` is the finished version. **These two have diverged.** Codex merged PRs #1–#5 straight into `main`:
  - campus-wide navigation and the move to `app-web/`
  - the One LMC launch intro and its build fixes
  - the "LMC Directions" launcher rename

  `dev` (e0d0d26) lacks all of that. **First task:** bring `dev` up to `main`, either by fast-forward or a merge PR, then keep working on `dev`. The `dev-build` release is stale (0.3.0-dev). `main-build` is 0.7.0-main and built successfully.
- **The Android `main` workflow is pinned to kiosk commit `9ef31c5591232f9d41eb9559734d5e11b12c3389`.** `dev` builds from kiosk `kyle_dev`. Decide whether to keep that pin or move `main` to kiosk `main` once the kiosk's `main` is updated.
- **Open kiosk PR #1** (`kyle_dev` ← RobertLQuigleyLMC's `kyle-dev-clean`) moves all of the inline JS and CSS out of `index.html` into `main.js` and `styles/style.css`, and loads the JS deferred. **Don't merge it as-is.** Check these first:
  - The `IN_APP` hooks use `document.write`. With a deferred script, the app.js loader at the end of the main script would wipe the page. Switch to creating script elements, or have `main.js` load `app/app.js`.
  - `resetIdle()` and `goFullscreen()` must still return early when `IN_APP` is set.
  - Every wrapped function above must stay a top-level global.
  - Run the Android smoke test against that branch: dispatch the workflow with input `kiosk_ref`, or run `KIOSK_REF` locally.

## What the app does now (Android, English only)
- The header reads "LMC - Directions and Information". No building is assumed at launch.
- Search covers all of LMC, with no Todd boost. The people/locations per-building toggle is hidden.
- Events come from every campus and carry a Map badge that opens the right building.
- There is a "Campus & building maps" picker and a "Buildings & campuses" list.
- Device GPS shows a blue dot on the campus map. The map is georeferenced with an affine fit (`APP_CAMPUS_GEO`), and location is watched only while the app is visible.
- The "Getting there" card hands off to Google Maps through a plain URL: no API key and **no per-request billing, ever**. It walks to the building's main entrance (`APP_ENTRANCES`, taken from OpenStreetMap), then shows the kiosk's existing indoor walking directions. It uses driving beyond 2 km. With no location, Google picks the mode.
- The live data fetch tries GitHub Pages first (Kyle's site, then jmbenak-lmc's) and falls back to the bundled copies.
- The layout adapts on its own: portrait for phones, landscape for tablets.
- Program QR codes become tappable links. Also wired up: the hardware back button, a dark status bar, and `tel:`/`mailto:` links.
- The launcher name is "LMC Directions". The app ID `edu.lakemichigancollege.toddcenter` is a **placeholder**; keep it until a store listing exists, because changing it later breaks updates.

## Building and testing (no Android Studio)
- Build in GitHub Actions: in LMC-Kiosk-Android, go to Actions > Android test APK > Run workflow. Pushes to `dev` or `main` also build. The APK lands on the pre-release `dev-build` or `main-build`, whose links never change. It is a sideload build signed with the committed debug key (`android/keystores/debug.p12`, password `android`), so it's **not for store release**.
- To build locally:
  ```bash
  npm ci
  ```
  ```bash
  npm run assemble
  ```
  ```bash
  npm test
  ```
  `npm test` runs a Playwright smoke test at four app sizes plus the board, and saves screenshots to `shots/`. The Capacitor CLI needs Node 24; use `npx -y node@24 …` if the machine has Node 22. Chromium is at `/opt/pw-browsers/chromium`.
- After any app-related kiosk change, start an Android build and check the smoke test.
- This session can use only REST `gh api`. Repository settings writes and remote branch deletes are blocked, so ask Kyle to do those himself.

## Still to verify (needs a real device or someone on site)
- On a phone and on a tablet: the location permission prompt, the Maps hand-off for walking and for driving, the back button, the status bar and insets, and the launch intro, including skipping it with a tap or when reduced motion is on.
- Entrance positions:
  - Todd Center: two "main" doors; the west door, 42.0948595/-86.3915148, is used.
  - Main Building: the south accessible entrance is used.
  - Mendel: a guess.
- Whether the all-campus event places map correctly for every building code (`BUILDING_CODES` in `scripts/fetch-events.mjs`).

## Not started yet
- **Phase 0, store accounts:**
  - The college needs a D-U-N-S number, a Google Play Console organization account and an Apple Developer Program organization account.
  - Store work also needs a real release keystore (Play App Signing), a privacy policy page covering location use, and a final app ID and name.
- **iOS, later:**
  - `npx cap add ios`. Building needs Xcode, so a Mac or a macOS GitHub Actions runner (`macos-latest`).
  - Add `NSLocationWhenInUseUsageDescription` to Info.plist.
  - Directions can hand off to Apple Maps (`maps.apple.com/?daddr=lat,lng&dirflg=w|d`) or to Google Maps if it's installed; still no billing.
  - Testing goes through TestFlight.
  - Expect App Store guideline 4.2 (minimum functionality): the location and directions features, the native launch, and offline data help it read as more than a website wrapper.
  - Keep the web layer shared: an iOS shell should reuse `app-web/` and `tools/assemble.mjs`, not fork them.
- Spanish in the app: the kiosk has it, but the first Android release is English only.
- Indoor positioning: deferred. An earlier idea was to detect entering or leaving a building and re-route from there.

## Conventions and notes
- Keep the board's Todd Center behaviour unless asked. App-wide behaviour (all campuses, all of LMC) goes in `app-web/`, and shared data or board changes go in the kiosk.
- Keep the notes for Jim (jmbenak-lmc, the upstream owner) current in both repos' `docs/notes-for-upstream-and-forks.md`. That includes the table of hard-coded addresses: `APP_DATA_SITES`, the User-Agent in the fetch scripts, `PROGRAMS_SITE`, and the workflow's `repository:` line.
- Map data credit: entrance and building data © OpenStreetMap contributors, ODbL.
- Don't put personal details in requests to outside services. Don't open PRs unless asked.

**Suggested first steps:**
1. Reconcile Android `dev` with `main`.
2. Confirm that a `dev` build passes.
3. Review kiosk PR #1 against the checklist above.
4. Ask Kyle for device test results and entrance confirmations before doing more feature work.
