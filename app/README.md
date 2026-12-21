# Android app layer (legacy)

> **Current ownership:** Android app features now live in [LMC-Kiosk-Android/app-web](https://github.com/kyleleroykelly/LMC-Kiosk-Android/tree/main/app-web). New builds replace this folder at assembly time. The notes below describe the historical layer; see [the current integration notes](../docs/notes-for-upstream-and-forks.md#android-app-capabilities-and-ownership) for app capabilities and shared-code expectations.

The Android app (the `LMC-Kiosk-Android` repository) shows this kiosk on phones and tablets. Its build copies this repository's files into the app, so the app and the board share one `index.html`, `data.js` and `lang.js`. A directory fix in `data.js` reaches both.

The files in this folder change the kiosk for the app. They load **only inside the app**: `index.html` checks for the app (`window.IN_APP`, true only when Android's app shell is around the page) and loads nothing from here otherwise. On the Clevertouch board and in a web browser the kiosk is exactly as before, with no switch or setting to show.

| File | What it does | Edit it? |
|---|---|---|
| `app-data.js` | Entrance positions for the Directions buttons, the live data addresses, the campus map's position on the globe | Yes, to correct an entrance or add a building |
| `app.css` | Phone (upright), tablet (upright) and sideways layouts | For layout changes |
| `app.js` | No start screen or idle reset; the "Getting there" card; your location on the campus map; the phone's own keyboard for search; tappable phone numbers, emails and links; the Android Back button | For app features |
| `app-early.js` | Reads the directory and events from the live site while the app runs, falling back to the copy built into the app. For events it reads the all-campus lists (`events-all.json`, `upcoming-all.json`) | Rarely |

Two more files are added by the app's build, not kept here: `app/capacitor.js` (the Android shell's page library) and `app/build-info.js` (the app's version, shown in the footer as "app 0.N.0-dev").

## How directions work

1. Each place shows a **Getting there** card under its room plate, with how far away it is and a **Directions** button. The button opens Google Maps with walking directions from where you are to the building's entrance (`APP_ENTRANCES` in `app-data.js`). It switches to driving for the other campuses, or when you are more than 2 km away.
2. Inside the building, the kiosk's own directions and floor plan take over. On the Todd Center plans the star marks the main lobby, where those directions start.
3. The campus map shows a blue dot where you are.

## Differences from the board

- Events: every event in the public LMC calendar, at any campus (the board shows only the Todd Center). Tapping an event in another building opens that building with Getting there.
- Find a person and search always cover all of LMC; the Todd Center / All of LMC switch is hidden.

The app asks for location the first time someone opens a place, and uses it only while the app is on screen. Nothing is sent anywhere: the distance is worked out on the phone, and only the destination goes to Google Maps when someone taps Directions.

## Keeping it working

`app.js` wraps a few of the kiosk's functions by name: `render`, `renderDetail`, `renderMap`, `renderSearch`, `renderEvents`, `eventRowHTML`, `bindEventRows`, `roomFromLocation`, `progWire`, `showProgKbd`, `ptnEmailQR` and `phoneCard`. It also uses `current`, `stack`, `go`, `back`, `goHome`, `applyStatic`, `fitMaps`, `buildingKey`, `campusOf`, `displayRoom`, `fmtTime`, `BDIR`, `BUILDING_NAME` and `YOU_ARE_HERE`. If one of these is renamed in `index.html`, update `app.js` too. The app repository's build runs a check (`npm test`) that opens every main screen at phone and tablet sizes and fails if something is missing.

The first app release is English only.
