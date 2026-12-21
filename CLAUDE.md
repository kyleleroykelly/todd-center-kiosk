# LMC kiosk and app

Read README.md first. If this repository was forked or merged from elsewhere (for example jmbenak-lmc/todd-center-kiosk), also read docs/notes-for-upstream-and-forks.md. This repository is one half of the project:

- This repository: the web kiosk (Todd Center Clevertouch board) and, in `app/`, the Android app's changes to it.
- kyleleroykelly/LMC-Kiosk-Android: the Android shell, its build (GitHub Actions, APK on the Releases page) and a phone/tablet screen check. It builds from this repository's `kyle_dev` branch. After an app-related change here, start a build there (Actions > Android test APK > Run workflow).

Rules:
- Work on `kyle_dev` (the GitHub Pages test site and the default branch). `main` is the finished version, merged by pull request.
- Every release: update `KIOSK_VERSION` in index.html and add a CHANGELOG.md entry; start the commit message with the version.
- The board must never show app features or an app-mode switch. App code loads only when `window.IN_APP` is true (inside the Android app); index.html holds only the few lines that load `app/`.
- `app/app.js` wraps kiosk functions by name (list in app/README.md). Renaming one of them breaks the app: update app.js too.
- The scope is growing beyond the Todd Center (all buildings, the app). Keep the board's Todd Center behaviour unless asked; app-wide behaviour (all campuses, all of LMC) goes in `app/`.
- The first Android release is English only.
