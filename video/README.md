# LMC Career & Workforce Education — program slideshow video

Source for the program slideshow that plays on the Todd Center kiosk start screen and on
signage. One set of program data produces two silent 1920×1080 MP4s, one English and one Spanish:

- `output/LMC_CWE_Programs_EN_1080p.mp4`
- `output/LMC_CWE_Programs_ES_1080p.mp4`

The current copies are in the kiosk's `media/` folder (`../media/`). `output/` is where a new
render lands; it isn't saved in Git, so copy a finished render into `media/` (step 4 below).

Each video opens with a title slide, then each department: a department slide followed by one
slide per program. A program whose course list doesn't fit on one slide gets "Part 1 of 2",
"Part 2 of 2" and so on. A closing "Apply now for free" slide has a QR code for each department.
Next to each MP4 there is a `.slides.txt` file listing when each slide starts.

Each video runs about 12.9 minutes and is about 85–90 MB. The final encode uses x264 CRF 24, which
keeps each file under GitHub's 100 MB per-file limit. If more programs push a file past that,
raise the CRF in `scripts/render.mjs` (`assemble`) by 1–2.

## Where the content comes from

| File | What it holds |
|---|---|
| `data/programs.json` | Every program: name, credential, tagline, description, total credits, online/new flags, QR link, photo, course sections, notes, careers and wages. Imported from the **LMC Program Sheet Builder** (2026–27 catalog); a program the builder lacked was filled in from lakemichigancollege.edu (`"source"` says which). |
| `data/departments.json` | Department order and names, which programs appear under each one (each program appears once), the department photo, and the link each department's QR code opens on the closing slide. |
| `data/i18n/en.json`, `data/i18n/es.json` | Screen wording ("Course Requirements", "Scan for full program details"…) and, in `es.json`, the Spanish translation of every department name, program name, credential, tagline, description, note and career title. Official course titles stay in English, as catalog names. |
| `data/timing.json` | How long each kind of slide stays on screen. A program slide's time grows with the amount of text on it. |
| `data/photos.json` | Where each photo in `assets/photos/` came from (lakemichigancollege.edu). |
| `template/` | The slide design: HTML, CSS (LMC red/navy, Open Sans) and the layout script. |
| `scripts/render.mjs` | Builds the slides and encodes the videos. |

QR codes on the program slides open each program's page on the LMC program website, the same
links the program sheets use.

## Updating the video

1. Edit `data/programs.json` (or `departments.json`, `timing.json`, the photos).
   For a new or changed program, also add or update its Spanish text in `data/i18n/es.json`.
   If you skip that, the render lists every text without a translation and shows it in English.
2. Check the slides as still images (takes about 20 seconds):
   ```bash
   node scripts/render.mjs all --stills
   ```
   The previews are in `build/en/preview/` and `build/es/preview/`. The render also warns about
   any slide whose text doesn't fit.
3. Render the videos (about 20 minutes per language on a 4-core machine):
   ```bash
   node scripts/render.mjs all
   ```
   Use `en` or `es` instead of `all` for one language, `--only <program-id>` for a quick clip
   of one program, and `--no-motion` to skip the slow photo zoom (faster).
4. Copy the MP4 from `output/` into the kiosk's `media/` folder (`../media/`) and point
   `ATTRACT_VIDEO` in the kiosk's `data.js` at it.
   Use a new file name (for example `..._v3.mp4`) so the kiosk doesn't keep playing a cached copy.

Run all commands from this `video/` folder. To preview the design in a browser, serve this folder (`python3 -m http.server`) and open
`template/slides.html?lang=en&preview=1` after one render has written `build/deck.en.js`.

## Requirements

- Node.js 18 or newer, then `npm install` (installs the QR code library).
- Playwright with Chromium: `npm install -g playwright && npx playwright install chromium`
  (skip this if Playwright is already installed).
- ffmpeg 4.3 or newer on the PATH.

## Notes

- The Spanish text was machine-translated. Have a fluent Spanish speaker review `data/i18n/es.json`
  (or the Spanish stills) before the video goes on public screens.
- The photos come from lakemichigancollege.edu. Some may be stock or licensed images, so confirm
  with LMC Marketing that they're cleared for signage.
- Programs marked new in the builder show a "New program for 2027–2028" badge.
