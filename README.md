# The Legends Of Ren Zu

Source of the reader and installable PWA behind the APK.

- `index.html` — the reader shell. The "Tap to enter" intro lives here as plain HTML
  so it paints immediately and clears itself within one second.
- `app.bundle.js` — the reader app, precompiled (JSX → JS). React is served from
  `/vendor`, not a CDN, so nothing is compiled in the browser anymore.
- `assets/intro/` — the intro artwork derivatives (WebP/AVIF) used by the shell.

See `INTRO_FAST_LOAD_NOTES.md` for what changed in the intro and why.

## Android APK

Official Android test build for The Legends Of Ren Zu by The Omniarch.

Download the latest APK from Releases.

If Android warns that the file may be harmful, this is because the APK is not installed from Google Play yet.
