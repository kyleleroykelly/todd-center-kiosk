# Todd Center Kiosk changelog

Versions use MAJOR.MINOR.PATCH. The current version shows in the kiosk footer and in `KIOSK_VERSION` in `index.html`.

- **MAJOR**: a new section of the kiosk or a change in where its data comes from
- **MINOR**: a new feature or screen within an existing section
- **PATCH**: fixes and small display changes

When you release a change, update `KIOSK_VERSION`, add an entry here, and start the commit message with the version, for example `v2.0.1: fix room for Financial Aid`.

## v2.21.0 (2026-12-21)
- The calendar Actions also save every event in the public LMC listing, at any campus, to `events-all.json` and `upcoming-all.json`, with locations like "Hanson Technology Center, H-102 (Fab Lab)". The board still shows only the Todd Center (`events.json` and `upcoming.json` are unchanged)
- Android app: shows events at every campus; an event in another building opens that building with directions
- Android app: no Todd Center / All of LMC switch; Find a person and every search cover all of LMC

## v2.20.0 (2026-12-21)
- Groundwork for the Android app (the `LMC-Kiosk-Android` repository): a new `app/` folder with phone and tablet layouts, a "Getting there" card with walking directions in Google Maps to each building's entrance, your location on the campus map, and live data. See `app/README.md`
- The app's files load only inside the app. On the board and in a web browser nothing changes and nothing new shows; `index.html` gained only the few lines that load them, and the idle reset and full-screen request now skip themselves inside the app

## Videos added (2026-12-16)
- Added the new English and Spanish program slideshow videos to `media/` (`LMC_CWE_Programs_EN_1080p.mp4`, `LMC_CWE_Programs_ES_1080p.mp4`, about 13 minutes each) with their slide timing lists, and their source in `video/`. The start screen still plays the current video until `ATTRACT_VIDEO` is changed

## v2.19.0 (2026-12-14)
- Spanish stage 3: Spanish for the content in `data.js` and the maps: walking directions, floor names, places (Restrooms, Elevator, classrooms), directions to other buildings, campus names, "You are here", the help line, the video pop-up heading and the Berrien Talent Collaborative line. It's a single `SPANISH` list at the end of `data.js`; text without a Spanish line shows in English
- Spanish search words for the places (baño, elevador, salón...)
- The review workbook has a second tab, "Places and directions", for these phrases

## v2.18.1 (2026-12-13)
- Fixed: the Spanish preview could stay in English when the browser reused an older saved copy of `lang.js`. The kiosk now always loads a fresh `lang.js`, as it does `data.js`
- Browsers are told not to translate the kiosk (Chrome could otherwise turn the Spanish back into English, or translate the English)

## v2.18.0 (2026-12-13)
- Spanish stage 2: draft Spanish for all of the kiosk's own wording in `lang.js` (not yet reviewed). Preview it by adding `?lang=es` to the kiosk's address; the board itself stays in English
- In Spanish, the clock uses the same time style as the events ("10:30 a. m.")
- `docs/kiosk-spanish-review.xlsx`: every phrase in English and Spanish, with columns for reviewers' corrections

## v2.17.2 (2026-12-13)
- Preparing for Spanish (stage 1 of 6): all of the kiosk's own wording moved into `lang.js`, and dates and times follow the chosen language. Nothing looks different yet; every screen was checked against the previous version

## v2.17.1 (2026-12-12)
- Berrien Talent Collaborative site: touching an email address shows a QR code that opens a new email to that address on the visitor's phone
- The rebuilt pages end with a Contact Us section (address, phone, Craig@ and jbauer@ emails) from `PARTNER.contact` in `data.js`, since the site's footer isn't in its content feed

## v2.17.0 (2026-12-12)
- New: touching the Berrien Talent Collaborative box on the start screen opens berrientalent.org inside the kiosk. Pages within the site work and go on the Back stack; links that leave the site, email links and the Request Info form are turned off, and touches keep the kiosk from timing out
- Two ways to show it (`PARTNER.mode` in `data.js`). "auto" (the default) shows the full site once the site allows it (`docs/berrientalent-web-team.md` is the note for LMC's web team), and until then rebuilds each page from the site's WordPress content feed: the site's menu, banner photo, title and content, in its own styles (`media/btc-site.css`)
- If the site can't be reached, the kiosk shows its QR code instead

## v2.16.0 (2026-12-11)
- New: Mendel Center floor plans (first, second and third floor, from the Mendel Center emergency plans). Rooms listed in the directory (such as MC-125, F127, F128, F129B, F-106B and the Box Office at Door 1) get a pin
- New: Benton Harbor campus map (from the campus wayfinding map, updated 4-22-24). Anyone in another Benton Harbor building gets a Campus map tab next to the floor plans, with the Todd Center starred and their building marked. People with no room on a plan (and everyone in Beckwith Hall) open on the campus map
- The Building map screen lists the campus map and the Mendel Center
- Directions for every building outside the Todd Center, like the Welch Center has: written directions plus a "Directions on your phone" QR code that opens Google Maps. Walking directions for the Main Building, Hanson Technology Center, Mendel Center and Beckwith Hall; driving directions for the South Haven Campus, the Bertrand Innovation Center in Niles and the Allegan Tech Center (`BUILDING_DIRECTIONS` in `data.js`)
- The Niles and Allegan locations show as the Bertrand Innovation Center and the Allegan Tech Center

## v2.15.2 (2026-12-11)
- Fixed: on the Clevertouch (its browser runs at about 1280x720), the "Host your event here" box was cut off at the bottom of Today's events when there were no events. On shorter screens the box is now more compact and leaves out the web address (the QR code links to the same page)

## v2.15.1 (2026-12-10)
- Start screen button now reads "Touch here to search people, places or Career and Workforce academic programs"

## v2.15.0 (2026-12-08)
- New optional LMC brand look (`theme-lmc.css`), matching the LMC program pages: LMC logo in the header and on the start screen, LMC red and navy, Open Sans with heavy italic capital headings, square corners, and a navy footer
- Turn it on with `THEME = "lmc"` in `data.js`. To preview it without changing the kiosk, add `?theme=lmc` to the kiosk's address
- The original look stays the default

## v2.14.0 (2026-12-08)
- **Programs** now shows the LMC program finder (degrees and certificates by area, from `PROGRAMS_SITE` in `data.js`, https://jmbenak71.github.io/lmc-programs/) inside the kiosk, in place of the faculty-by-program list. Program pages open in the kiosk, and Back returns to the finder
- On the kiosk, the printable PDF links and the Apply / Talk to an advisor buttons are hidden, and links that leave the program site (catalog, email, phone, job sites) show as plain text and do nothing
- The finder's search box uses the kiosk's own on-screen keyboard
- Touches inside the program pages keep the kiosk awake, so it does not return to the start screen while someone is reading
- Program tags in `data.js` still show on a person's page and still work in search

## v2.13.9 (2026-11-12)
- The events updates also read the newer page format, where the calendar data sits in a `__NUXT_DATA__` block
- Safety check: if a run finds no events anywhere on campus on any weekday, it stops and keeps the old file instead of saving an empty list, and logs what the page held
- `events.json` restored to the last good copy, after one run saved an empty list

## v2.13.8 (2026-11-12)
- Fixed: the events updates had failed since November 6, when the LMC calendar site changed its page format ("Unexpected token ';'"). The script now runs the page's data script in a sandbox, so extra statements don't break it, and logs a sample of the page if reading ever fails again
- Update Actions use actions/checkout@v5, actions/setup-node@v5 and Node 22 (clears the Node.js 20 deprecation warning)

## v2.13.7 (2026-11-11)
- The "Host your event here" card is one compact row (QR code beside the text) sized by screen height, so Today's events fits without scrolling on the welcome and menu screens, including when browser bars take up space

## v2.13.6 (2026-11-10)
- Second floor plan: the curved staircase arrow is back to its original direction (both plan files restored to their originals)
- Turned ground floor plan: the exit numbers in the blue circles (1 to 4) now read upright; exit 2, cut off by the plan's top edge, is redrawn whole just inside it

## v2.13.5 (2026-11-10)
- The "You are here" star is smaller and sits at the top of the grey lobby circle, above the LMC logo

## v2.13.4 (2026-11-10)
- "You are here" is no longer written on the map: the blue star marks the spot, and the legend under the map shows the star with "You are here"

## v2.13.3 (2026-11-10)
- Footer reads "For help, visit the administrative office on your left." (`FOOTER_HELP` in `data.js`)

## v2.13.2 (2026-11-10)
- Ground floor plan: added a stair arrow on the curved staircase showing people go up on the left side (the plan had none before)
- On the turned Todd Center map, the "You are here" label sits to the left of the star so it no longer covers the staircase

## v2.13.1 (2026-11-10)
- Second floor plan: the stair arrow on the curved staircase now runs up the left side, where people go up the stairs

## v2.13.0 (2026-11-10)
- Todd Center floor maps are turned 90 degrees to the right, to match the way people face the board (`TODD_MAP_TURNED` in `data.js`; turned plans are `floor-ground-turned.jpg` and `floor-second-turned.jpg`)

## v2.12.0 (2026-11-10)
- The Berrien Talent Collaborative box shows its QR code right next to the logo; the pop-up and the Open website button are gone

## v2.11.0 (2026-11-10)
- Welcome screen redesign: smaller video at the top left with a "Touch here to search people or places" button under it; Today's events on the right above the Berrien Talent Collaborative box, with the space request QR code and a See upcoming events button
- Welcome screen button in the footer returns to the welcome screen
- Today's events fall back to the nightly upcoming events data when the half-hourly update is late

## v2.10.0 (2026-11-03)
- The Berrien Talent Collaborative pop-up has an Open website button next to Close; the site opens in a new tab, which the kiosk closes after 5 minutes (`minutes` in `PARTNER`, `data.js`)

## v2.9.1 (2026-11-03)
- Fixed: the kiosk always loads a fresh `data.js`, so new settings (like the partner button) show up right away instead of after the browser's saved copy expires

## v2.9.0 (2026-11-03)
- Start screen redesign: "Welcome to the Todd Center" banner across the top with the clock, a larger video on the left, and the start button on the right
- Berrien Talent Collaborative button on the start screen; touching it shows a QR code for berrientalent.org (`PARTNER` in `data.js`, logo in `media/`)
- Fixed: touching the start screen no longer also touches the home screen button underneath it

## v2.8.0 (2026-10-15)
- Full screen by default: the kiosk hides the browser bars on the first touch, and again after a reload (`KIOSK_FULLSCREEN` in `data.js`)
- Web app manifest and icons, so the kiosk can be added to the board's home screen and open full screen

## v2.7.0 (2026-10-15)
- Programs video on the right side of the start screen (`media/`, set by `ATTRACT_VIDEO` in `data.js`), muted, with a pause button; it plays only while the start screen is showing
- Touching the video shows a QR code for the Contact Us page (`VIDEO_LINK` in `data.js`); touching anywhere else starts the kiosk as before

## v2.6.0 (2026-10-15)
- Directions to other buildings: `BUILDING_DIRECTIONS` in `data.js` holds directions from the Todd Center and a phone link for each building, shown with a QR code on people, offices, and the building map
- Welch Center added as the first building
- QR codes are made on the kiosk itself (`lib/qrcode.js`), so changing a link in `data.js` is all it takes

## v2.5.1 (2026-10-15)
- Calendar updates are gentler on the LMC calendar site: a longer pause between requests for the upcoming events run, a longer wait when the site says to slow down, and one room lookup per recurring event instead of one per meeting
- A day the calendar site won't return is skipped (the kiosk shows it as unavailable) instead of failing the whole update

## v2.5.0 (2026-10-15)
- Upcoming events: "See upcoming events" on the home page opens a monthly calendar of Todd Center events; touch a day to see its events, and touch an event with a room to see it on the map
- Upcoming events come from `upcoming.json`, filled nightly by the new GitHub Action `Update upcoming events` (about two months ahead)
- Search buttons on Programs and Elsewhere on campus
- All four home tiles are navy with a red top stripe

## v2.4.0 (2026-10-15)
- Search people button on Find a person and Search offices & rooms button on Offices & rooms, each searching only its own section (Todd Center first, with the All of LMC switch)
- Smaller home tiles; the events panel is wider

## v2.3.1 (2026-10-15)
- Shorter header, so more of each screen is content
- Always shown in light mode, even if the board's system setting is dark
- Overpass font kept in `fonts/` instead of loading from Google Fonts

## v2.3.0 (2026-10-15)
- Search bar removed from the home page; the tiles fill the space
- When there are no more Todd Center events today, the events panel invites visitors to request a space, with a QR code to lakemichigancollege.edu/community/space-use (`qr-space-use.svg`)

## v2.2.0 (2026-10-15)
- Search shows only the Todd Center by default, with a Todd Center / All of LMC switch and a button to show matches elsewhere at LMC

## v2.1.0 (2026-10-15)
- Find a person opens with Todd Center faculty and staff, with a Todd Center / All of LMC switch and a "Show everyone at LMC" button at the end of the list
- Search puts people in the Todd Center first, and last-name matches above first-name matches
- Search shows how many matches there are, and fits more results above the keyboard

## v2.0.0 (2026-10-15)
- Find a person lists everyone in the LMC directory, Benton Harbor first, with other campuses labeled and an A to Z bar
- Directory refreshes nightly from the LMC website (`directory.json`, GitHub Action `Update directory`)
- Corrections lists in `data.js`: DIRECTORY_REMOVE, DIRECTORY_FIX, DIRECTORY_ADD, PROGRAM_TAGS
- Siena Heights University removed
- Elsewhere on campus comes from the directory's office listings
- Floor maps added for the Main Building, Hanson Technology Center, Welch Center, and South Haven Campus, with zoom
- Rooms not marked on a floor plan show an orange pin for their wing and floor
- Building picker on the Building map screen
- Version shown in the footer

## v1.2.0 (2026-10-14)
- Today's events come from the LMC calendar, Todd Center rooms only (`events.json`, GitHub Action `Update Todd Center events`)
- Home page tiles resize to the screen so text never overlaps

## v1.1.0 (2026-10-14)
- Today's events panel on the home page
- Directory split into `data.js`; automatic reload when the site changes

## v1.0.0 (2026-10-14)
- First release: Todd Center directory, search with on-screen keyboard, floor maps with You are here, full-screen map, start screen
