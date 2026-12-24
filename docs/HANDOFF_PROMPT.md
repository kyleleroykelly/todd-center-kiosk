# Handoff prompt: Todd Center kiosk

Paste everything below the line into a new Claude Code session that has the
`kyleleroykelly/todd-center-kiosk` repository attached.

---

You're picking up an ongoing project: a touch-screen wayfinding kiosk for the Todd Center lobby at
Lake Michigan College (LMC). It runs on a Clevertouch board. Read `README.md` and `CHANGELOG.md`
first; they describe every file and every release.

## The project

- **Repo:** `kyleleroykelly/todd-center-kiosk`. It's a static site (`index.html`, `data.js`,
  `lang.js`) with no build step, served by GitHub Pages from branch `kyle_dev`:
  https://kyleleroykelly.github.io/todd-center-kiosk/
- **Where it came from:** a fork of my colleague Jim's kiosk (`jmbenak71/todd-center-kiosk`, live at
  https://jmbenak71.github.io/todd-center-kiosk/?theme=lmc). On Dec 13 we made our copy identical to
  Jim's, then built the Spanish work on top of it. Call him Jim. Don't guess anyone's full name from a
  GitHub username, in docs or anywhere else.
- **Data:** three GitHub Actions run scrapers in `scripts/` and commit the results. They write
  `events.json` (today's Todd Center events, every 30 minutes), `upcoming.json` (nightly) and
  `directory.json` (nightly). Commits named "Update Todd Center events", "Update upcoming events" and
  "Update directory" come from these bots. Don't hand-edit those three files.
- **Current version:** v2.19.0 (`KIOSK_VERSION` in `index.html`).

## How I work (please follow)

- Commit on `kyle_dev`. **Keep `main` matching:** after each push to `kyle_dev`, check that `main`
  fast-forwards (`git merge-base --is-ancestor origin/main HEAD`), then run
  `git push origin HEAD:refs/heads/main`. Push to no other branch without asking me. Don't open pull
  requests unless I ask.
- Release changes: bump `KIOSK_VERSION`, add a `CHANGELOG.md` entry, and start the commit message with
  the version (`v2.20.0: ...`). Keep `README.md` up to date.
- The bots commit often, so `git pull --ff-only origin kyle_dev` before you start.
- Before pushing, test in a real browser. Playwright and Chromium are already installed. Serve the
  repo with `python3 -m http.server 8765`. What has worked:
  - `page.clock.install({time})` then `clock.resume()`. Don't use `setFixedTime`; it breaks the
    kiosk's 500 ms tap delay.
  - Inject `*{animation:none!important;transition:none!important}` before comparing screenshots.
  - Route `events.json` and `upcoming.json` to fixtures.
  - Check that English screens are unchanged and that the page throws no errors.
- Explain results in plain language. I'm not a full-time developer.

## The Spanish project (main open work)

Decisions already made: formal Spanish ("usted"), neutral (not regional), no official LMC Spanish
names. **People's names, building names and room names stay in English.** Spanish speakers I know
will review everything before it goes live.

How it works:
- `lang.js` has `STRINGS.en` and `STRINGS.es`, about 156 keys each, with the same keys and
  placeholders. `t(key, vars)` looks them up.
- Elements tagged `data-t`, `data-t-aria` or `data-t-title` are filled by `applyStatic()`.
- `setLang(lang)` switches the language. `?lang=es` previews Spanish.
- Content in `data.js` (directions, floors, places, campus names) is translated with `dx(text)`,
  using the `SPANISH` list and `SPANISH_PATTERNS` at the end of `data.js`. Any text without a
  Spanish line shows in English.
- `lang.js` loads with a cache-busting query, like `data.js`. The page is marked `translate="no"`
  so Chrome doesn't auto-translate it.
- `docs/kiosk-spanish-review.xlsx` is the review workbook for reviewers. Tabs: "Read me first",
  "Phrases" (156 rows), "Places and directions" (48 rows).

Stages:
1. Done: extract all wording into keys (v2.17.2).
2. Done: Spanish UI, the `?lang=es` preview and the review workbook (v2.18.0, plus a cache fix in
   v2.18.1).
3. Done: Spanish for the content in `data.js` and on the maps (v2.19.0).
4. **Waiting on me:** apply the reviewers' corrections when I send back the workbook.
5. **Next:** add a visible English | Español button. It should:
   - be easy to hide until we go live
   - switch back to English when the kiosk times out to the welcome screen
   - make search ignore accents (so "bano" finds "baño")
   - add an Ñ key to the on-screen keyboard
   - show a short note that names stay in English
   - play the Spanish welcome video in Spanish (see below)
6. Then: README notes on maintaining the translations, plus a check that lists any text missing a
   Spanish version.

## Videos

- `media/LMC_CWE_Programs_Display_1080p_v2.mp4` is the video the welcome screen plays now
  (`ATTRACT_VIDEO` in `data.js`).
- `media/LMC_CWE_Programs_EN_1080p.mp4` and `media/LMC_CWE_Programs_ES_1080p.mp4` are new English
  and Spanish program slideshows (about 13 minutes each, silent, 1920×1080). Each has a
  `.slides.txt` timing list. **Neither is turned on yet.**
- The files they're built from are in `video/`; see `video/README.md`. Re-render with
  `node scripts/render.mjs all` from inside `video/` (about 20 to 35 minutes per language).
- Before the new videos go public:
  - a fluent speaker reviews the Spanish
  - LMC Marketing confirms the photos (taken from the college website) can be used this way
  - program owners check a few details: Data Science credits, Criminal Justice credit totals,
    Marine Maintenance length, and the "Agriculture is new" badges

## Other context

- **Ideas discussed but not started:**
  - Spanish for Jim's separate Programs site (`jmbenak71/lmc-programs`); that needs Jim's help
  - voice or microphone input
  - better accessibility and a simpler interface
- **Cleanup for me:** branch `claude/happy-shannon-jrlqxr` in the unrelated
  `kyleleroykelly/CAS-Invoice-Reminder` repo is a leftover. It's the same as that repo's main, and
  I'm deleting it on GitHub myself. Leave that repo alone.

## Start here

Pull the latest `kyle_dev`, read `README.md` and `CHANGELOG.md`, and open the live kiosk with
`?lang=es` to see the Spanish. Then tell me in a few lines what you see and propose a plan for
Stage 5. Don't start building until I say go.
