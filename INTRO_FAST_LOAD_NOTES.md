# Intro fast load (1 second)

The opening screen is now plain HTML in `index.html` (`#renzu-intro`), so it paints with
the first frame instead of waiting for three cdnjs scripts, a ~480 KB in-browser Babel
compile of the JSX, and a React mount.

- Dismisses itself after 1000 ms, or instantly on tap / Enter / Space / Escape.
- First paint needs only ~27 KB of HTML; the 335 KB chapter payload now sits at the end of
  `<body>` and is parsed in parallel with the deferred scripts.
- React 18.2 UMD is served from `/vendor/` (no CDN round-trip) and the app ships
  precompiled as `/app.bundle.js` (Sucrase JSX -> JS). No Babel in the browser.
- Intro artwork: inline 5 KB WebP placeholder (`assets/intro/intro-art-160` is inlined),
  with the sharp 320/560 px derivatives preloaded from `/assets/intro/`.
- `intro-preview.html` is a standalone copy with the scripts inlined for local preview.

## Mobile specifics

- The frame is capped by viewport *height* (`52svh`/`60svh`, with a `min(…vw)` fallback
  for older WebViews) so the artwork and all copy fit small phones and landscape.
- Under 560 px of height the blurb hides and margins tighten; under 360 px the title wraps.
- Taps use `pointerdown`/`touchstart` with `touch-action: manipulation`, so there is no
  300 ms double-tap delay and no grey flash; a single tap enters immediately.
- `<html>` is painted `#0b0704` before the main stylesheet parses, so a slow connection
  no longer flashes the old beige background first.
- The 58×62 px header emblem ships a 1x/2x `srcSet` (3.7 KB / 16 KB) so phones get sharp art.

## Entry rules (v2)

The intro is no longer "tap to enter". What a user gets:

| Situation | What happens |
| --- | --- |
| First load of a session (browser or app) | Screen is on while the app loads, minimum 0.5 s in the installed app / 1 s in a browser, then it enters **by itself** |
| Refreshing, switching back to the app, any later launch | Straight to the reader, the screen is skipped entirely (sessionStorage marker) |
| Tap before the app finished booting | Shows "opening…" and enters the moment the app is ready — never reveals a blank page |
| Slow / flaky cold start | A branded dark screen is written in the head before the CSS and 300 KB+ document arrive, so there is no white or beige flash |

Timings: the screen can no longer be *the* wait. It is rendered in the head, so it paints
on the first frame, and it leaves on its own as soon as the app is up (0.5 s installed,
1 s browser, whichever is longer). The remaining wait on a cold APK start is the WebView
loading the page at all; precaching the shell (sw.js `renzu-v3`) is what removes that.

## If it is still slow in the installed APK

The APK is a Trusted Web Activity (`com.theomniarch.legendsofrenzu`, see
`.well-known/assetlinks.json`), so what you see before the page is Android/Chrome's own
startup, not this HTML:

1. Reinstall the app after deploying these files: the old shell is cached by the service
   worker, and an installed app keeps its old copy until the worker updates.
2. In the long run, a native APK (Capacitor/Flutter/bare WebView with the bundle inside)
   removes the remote-load wait entirely. The intro above then costs 0 ms because the
   page is local.
