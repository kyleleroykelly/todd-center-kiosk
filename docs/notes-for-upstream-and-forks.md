# Notes for jmbenak-lmc/todd-center-kiosk and other forks

This is Kyle Kelly's copy of the kiosk, forked from [jmbenak-lmc/todd-center-kiosk](https://github.com/jmbenak-lmc/todd-center-kiosk). Since the fork, the project has grown past the Todd Center board. It now covers all of LMC's buildings and has an Android app, [kyleleroykelly/LMC-Kiosk-Android](https://github.com/kyleleroykelly/LMC-Kiosk-Android), built from this repository. These notes are for anyone who merges these changes back, forks either repository, or points a build or AI assistant at them.

## What changed here since the fork (v2.20.0 and later)

| Change | Effect on the board | Files |
|---|---|---|
| Android app layer | None. It loads only inside the Android app (`window.IN_APP`), and nothing new shows in a browser | `app/` (all new), about 15 lines in `index.html` |
| Idle reset and full-screen request skip themselves inside the app | None | `index.html` (`resetIdle`, `goFullscreen`) |
| All-campus event lists for the app | None. The board still reads `events.json` and `upcoming.json`, which keep their Todd Center content | `scripts/fetch-events.mjs` (`OUT_ALL`), both calendar workflows, new `events-all.json` and `upcoming-all.json` |
| Docs | None | `README.md`, `CHANGELOG.md`, `CLAUDE.md`, `AGENTS.md`, `app/README.md`, this file |

The full list is in `CHANGELOG.md`.

## Android app capabilities and ownership

The Android app is campus-wide and has no assumed starting building. Its home
banner reads **LMC - Directions and Information**. It offers all-campus people,
office and room search without a Todd Center preference; a map chooser for the
Benton Harbor campus and available building floor plans; and a building/campus
directory with directions even when no floor plan is available. Restrooms and
elevators are discoverable by search wherever recorded. The location dot is
based on device GPS, and the Todd floor-plan star marks the main lobby only.
Directions target the chosen building entrance; travel mode depends on the
user's distance, or Google Maps' default when location is unavailable.

Programs are embedded as on the kiosk, but the phone removes the program-page
QR image and scan instruction, and restores tappable Admissions, advisor,
catalog, PDF, email and telephone links. A direct link opens the program page
in the device browser. The physical board retains QR behavior.

**Repository boundary:** all new Android-only UI and behavior are maintained
in [LMC-Kiosk-Android/app-web](https://github.com/kyleleroykelly/LMC-Kiosk-Android/tree/main/app-web).
Android assembly replaces the historical `app/` assets in its own build
output, not in this repository. Common maps, directory corrections, program
site address, calendars and native-only `window.IN_APP` loading hooks remain
here. The build checks that the board does not load the app layer. Jim and
other contributors should coordinate changes to shared functions, map keys,
directory schemas or loading hooks with the Android repo; the app's
`app-web/README.md` lists the wrapped functions.

## Merging into jmbenak-lmc/todd-center-kiosk

- The changes are safe for the board: every app feature switches itself off outside the Android app. They were checked by opening the page as the board and confirming nothing from `app/` loads (the app repository runs this check on every build).
- Merge `scripts/fetch-events.mjs` together with both workflow files (`update-events.yml`, `update-upcoming.yml`): the workflows pass `OUT_ALL` and commit the `-all.json` files. Without the workflow changes, the script behaves as before.
- When this was written, the upstream site had no `upcoming.json` (it returned 404), so its "Update upcoming events" Action may not be enabled there.
- If the upstream repository doesn't want the legacy app assets, it can leave out `app/`. The Android build supplies its own assets, but needs the conditional loading hooks in `index.html`.

## Addresses written into the code

Change these in a fork that should stand on its own:

| Where | What | Why |
|---|---|---|
| LMC-Kiosk-Android `app-web/app-data.js`, `APP_DATA_SITES` | `kyleleroykelly.github.io/todd-center-kiosk/` first, then `jmbenak-lmc.github.io/todd-center-kiosk/` | Where the app reads the live directory and events. The first one that answers wins |
| `scripts/fetch-directory.mjs`, `scripts/fetch-events.mjs` | User-Agent names `github.com/kyleleroykelly/todd-center-kiosk` | Identifies the scraper to the LMC sites |
| `data.js`, `PROGRAMS_SITE` | `jmbenak71.github.io/lmc-programs/` | The program finder (unchanged from upstream) |
| LMC-Kiosk-Android, `.github/workflows/android-apk.yml` | `repository: kyleleroykelly/todd-center-kiosk` | Which kiosk the app is built from |

## Conventions in this copy

- `kyle_dev` holds the day-to-day work and is the default branch and the test site. `main` is the finished version, merged by pull request.
- Every release updates `KIOSK_VERSION` in `index.html` and adds a `CHANGELOG.md` entry.
- The board keeps its Todd Center behaviour. Android-specific presentation and behavior go in LMC-Kiosk-Android's `app-web/`; shared data remains here.
- LMC-Kiosk-Android's `app-web/app.js` wraps kiosk functions by name (listed in its README). Coordinate renames in `index.html` with that repository.
- The first Android release is English only. The kiosk's Spanish (`lang.js`, `SPANISH` in `data.js`) is unchanged.

## Map and location data

- Building entrance positions (`APP_ENTRANCES` in LMC-Kiosk-Android's `app-web/app-data.js`) and the campus map's position on the globe (`APP_CAMPUS_GEO`) come from OpenStreetMap (© OpenStreetMap contributors, ODbL). The Todd Center and Main Building entrances still need checking on site; see the comment in that file.
- The app uses no paid map service. Directions open Google Maps through an ordinary link, with no API key and no billing.
