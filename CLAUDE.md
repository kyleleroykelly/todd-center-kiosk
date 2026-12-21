# LMC kiosk and app

Read README.md first. If this repository was forked or merged from elsewhere (for example jmbenak-lmc/todd-center-kiosk), also read docs/notes-for-upstream-and-forks.md. This repository is one half of the project:

- This repository: the web kiosk (Todd Center Clevertouch board) and shared directory, map and calendar data. `app/` is the legacy Android layer.
- kyleleroykelly/LMC-Kiosk-Android: the Android-only web layer (`app-web/`), Android shell, build and phone/tablet screen check. Its build overlays its own app files onto shared kiosk content. Android-only changes go there; shared data and board changes go here. See docs/notes-for-upstream-and-forks.md.

Rules:
- Work on `kyle_dev` (the GitHub Pages test site and the default branch). `main` is the finished version, merged by pull request.
- Every release: update `KIOSK_VERSION` in index.html and add a CHANGELOG.md entry; start the commit message with the version.
- The board must never show app features or an app-mode switch. App code loads only when `window.IN_APP` is true (inside the Android app); index.html holds only the few lines that load `app/`.
- The Android repository's `app-web/app.js` wraps shared kiosk functions by name. Coordinate changes to those functions or conditional loading paths with the Android repo; do not edit the legacy layer for new Android features.
- The scope is growing beyond the Todd Center (all buildings, the app). Keep the board's Todd Center behaviour unless asked; Android-only behavior goes in LMC-Kiosk-Android's `app-web/`.
- The first Android release is English only.
