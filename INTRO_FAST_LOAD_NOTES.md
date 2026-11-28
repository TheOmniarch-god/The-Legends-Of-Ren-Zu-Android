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
