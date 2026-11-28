const _jsxFileName = ""; function _nullishCoalesce(lhs, rhsFn) { if (lhs != null) { return lhs; } else { return rhsFn(); } } function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }    const { useState, useRef, useEffect, useCallback } = React;


const CHAPTERS = window.__CHAPTERS__

const THEMES = ["all","hope","self","fate","freedom","love","failure","fear","ordinary","sacrifice","identity","wisdom","strength","betrayal","death","life","perseverance","loneliness","pride","cognition","ambition","meaning","rules","time","reputation","dreams"];
function getTags(ch) {
  const text = (ch.title + " " + ch.body).toLowerCase();
  return THEMES.filter(t => t !== "all" && text.includes(t));
}
const TAGGED = CHAPTERS.map(c => ({ ...c, tags: getTags(c) }));

// ─── Star Field ───────────────────────────────────────────────────────────────
// ─── Star Field ───────────────────────────────────────────────────────────────
function StarField({ dark }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!dark) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W, H, raf;
    const resize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const STARS = Array.from({ length: 180 }, () => ({
      x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
      r: Math.random() * 1.1 + 0.15, vx: (Math.random() - 0.5) * 0.06, vy: (Math.random() - 0.5) * 0.06,
      base: Math.random() * 0.55 + 0.18, pulse: Math.random() * Math.PI * 2,
      pspd: Math.random() * 0.006 + 0.002, blue: Math.random() < 0.15,
    }));
    const LINKS = [];
    for (let i = 0; i < STARS.length; i++)
      for (let j = i + 1; j < STARS.length; j++) {
        const dx = STARS[i].x - STARS[j].x, dy = STARS[i].y - STARS[j].y;
        if (Math.sqrt(dx*dx + dy*dy) < 110 && Math.random() < 0.045) LINKS.push([i, j]);
      }
    let shooters = [], nextShoot = 300 + Math.random() * 500, frame = 0;
    const draw = () => {
      frame++;
      ctx.clearRect(0, 0, W, H);
      LINKS.forEach(([i, j]) => {
        const a = STARS[i], b = STARS[j];
        ctx.strokeStyle = "rgba(255,255,255,0.032)"; ctx.lineWidth = 0.5;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      });
      STARS.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.pulse += p.pspd;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        const alpha = p.base * (0.75 + 0.25 * Math.sin(p.pulse));
        const col = p.blue ? `rgba(210,225,255,${alpha.toFixed(3)})` : `rgba(255,255,255,${alpha.toFixed(3)})`;
        if (p.r > 0.75) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          g.addColorStop(0, p.blue ? `rgba(200,220,255,${(alpha*0.35).toFixed(3)})` : `rgba(255,255,255,${(alpha*0.28).toFixed(3)})`);
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r*4, 0, Math.PI*2); ctx.fill();
        }
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
      });
      if (frame >= nextShoot) {
        shooters.push({ x: Math.random()*W*0.7, y: Math.random()*H*0.5, len: 90+Math.random()*110, angle: Math.PI*0.22+(Math.random()-0.5)*0.25, speed: 7+Math.random()*7, life: 1 });
        nextShoot = frame + 350 + Math.random() * 600;
      }
      shooters = shooters.filter(s => s.life > 0.02);
      shooters.forEach(s => {
        s.x += Math.cos(s.angle)*s.speed; s.y += Math.sin(s.angle)*s.speed; s.life -= 0.022;
        const tail = ctx.createLinearGradient(s.x, s.y, s.x-Math.cos(s.angle)*s.len, s.y-Math.sin(s.angle)*s.len);
        tail.addColorStop(0, `rgba(255,255,255,${(s.life*0.85).toFixed(2)})`);
        tail.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = tail; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x-Math.cos(s.angle)*s.len, s.y-Math.sin(s.angle)*s.len); ctx.stroke();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [dark]);
  if (!dark) return null;
  return React.createElement('canvas', { ref: canvasRef, style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 80}} );
}
// ─── Light-mode ink blobs ──────────────────────────────────────────────────────
function InkBlobs({ show }) {
  if (!show) return null;
  return (
    React.createElement('div', { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 86}}
      , React.createElement('div', { style: { position: "absolute", top: "-25%", left: "58%", width: 680, height: 680, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,0,0,0.026) 0%, transparent 68%)", animation: "blobDrift 16s ease-in-out infinite alternate" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 87}} )
      , React.createElement('div', { style: { position: "absolute", top: "52%", left: "-18%", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,0,0,0.016) 0%, transparent 68%)", animation: "blobDrift 20s ease-in-out infinite alternate-reverse" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 88}} )
    )
  );
}

// ─── Scroll progress bar ──────────────────────────────────────────────────────
function ScrollProgress({ dark, customColor }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setPct(el.scrollHeight - el.clientHeight > 0 ? (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const bg = customColor || (dark ? "linear-gradient(90deg, rgba(220,220,220,0.8), rgba(255,255,255,0.9))" : "linear-gradient(90deg, rgba(0,0,0,0.3), rgba(0,0,0,0.18))");
  return (
    React.createElement('div', { style: { position: "fixed", top: 0, left: 0, right: 0, height: 2, zIndex: 100 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 106}}
      , React.createElement('div', { style: { height: "100%", width: `${pct}%`, background: bg, transition: "width 0.1s linear", boxShadow: dark ? "0 0 12px rgba(255,255,255,0.3)" : "none" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 107}} )
    )
  );
}

// ─── Artwork images (base64 embedded) ─────────────────────────────────────────
// Header emblem: the small sharp derivative instead of the 39 KB base64 copy.
const IMG_COLOR = "/assets/intro/emblem-120.webp";
const IMG_COLOR_SRCSET = "/assets/intro/emblem-120.webp 1x, /assets/intro/intro-art-320.webp 2x";

const IMG_LOGO = "/assets/omniarch-footer-logo.webp";

const DiscordIcon = ({ size = 16 }) => (
  React.createElement('svg', { width: size, height: size, viewBox: "0 0 24 24"   , fill: "currentColor", __self: this, __source: {fileName: _jsxFileName, lineNumber: 118}}, React.createElement('path', { d: "M20.317 4.369A19.79 19.79 0 0 0 15.885 3c-.211.375-.444.879-.608 1.282a18.27 18.27 0 0 0-5.487 0A12.6 12.6 0 0 0 9.182 3 19.736 19.736 0 0 0 4.748 4.369C2.077 8.32 1.357 12.18 1.62 15.98a19.9 19.9 0 0 0 5.993 3.03c.484-.66.915-1.36 1.285-2.098a12.9 12.9 0 0 1-2.025-.97c.17-.125.337-.256.498-.39a14.2 14.2 0 0 0 12.26 0c.163.134.328.265.498.39-.642.378-1.323.703-2.026.97.37.737.8 1.438 1.285 2.098a19.86 19.86 0 0 0 5.994-3.03c.318-4.4-.532-8.226-2.066-11.611zM8.02 13.33c-.787 0-1.43-.728-1.43-1.62 0-.894.63-1.622 1.43-1.622.808 0 1.444.737 1.43 1.622 0 .892-.622 1.62-1.43 1.62zm7.96 0c-.787 0-1.43-.728-1.43-1.62 0-.894.63-1.622 1.43-1.622.808 0 1.444.737 1.43 1.622 0 .892-.614 1.62-1.43 1.62z"                                                                                , __self: this, __source: {fileName: _jsxFileName, lineNumber: 118}}))
);
const YouTubeIcon = ({ size = 16 }) => (
  React.createElement('svg', { width: size, height: size, viewBox: "0 0 24 24"   , fill: "currentColor", __self: this, __source: {fileName: _jsxFileName, lineNumber: 121}}, React.createElement('path', { d: "M23.5 6.2a2.96 2.96 0 0 0-2.08-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.42.5A2.96 2.96 0 0 0 .5 6.2 30.9 30.9 0 0 0 0 12a30.9 30.9 0 0 0 .5 5.8 2.96 2.96 0 0 0 2.08 2.1c1.92.5 9.42.5 9.42.5s7.5 0 9.42-.5a2.96 2.96 0 0 0 2.08-2.1A30.9 30.9 0 0 0 24 12a30.9 30.9 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"                                                           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 121}}))
);
const TikTokIcon = ({ size = 16 }) => (
  React.createElement('svg', { width: size, height: size, viewBox: "0 0 24 24"   , fill: "currentColor", __self: this, __source: {fileName: _jsxFileName, lineNumber: 124}}, React.createElement('path', { d: "M16.6 5.82a4.28 4.28 0 0 1-3.06-1.27 4.28 4.28 0 0 1-1.31-2.99h-2.96v13.36c0 1.4-1.14 2.54-2.54 2.54a2.54 2.54 0 0 1 0-5.08c.28 0 .55.04.8.13V9.55a5.5 5.5 0 0 0-.8-.06A5.5 5.5 0 1 0 12.23 15V9.13a7.2 7.2 0 0 0 4.37 1.48V7.6c-.01 0 0 .22 0 0z"                                         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 124}}))
);
// IMG_LINE: the outline layer is served as /assets/intro/intro-line-200.webp by the HTML intro shell.

// ─── Intro screen ─────────────────────────────────────────────────────────────
// ─── Bouncing Balls — header animation ────────────────────────────────────────
function BouncingBalls({ dark, scroll }) {
  // Ball color: black on light/scroll, white on dark
  const ballColor = dark
    ? "rgba(255,255,255,0.13)"
    : scroll
      ? "rgba(15,8,0,0.10)"
      : "rgba(0,0,0,0.10)";
  const balls = [
    { size: 8,  startX: "8%",  delay: 0,    duration: 3.8, amplitude: 18, phase: 0 },
    { size: 5,  startX: "18%", delay: 0.6,  duration: 4.5, amplitude: 12, phase: 1 },
    { size: 10, startX: "30%", delay: 1.1,  duration: 3.2, amplitude: 22, phase: 0.4 },
    { size: 6,  startX: "45%", delay: 0.3,  duration: 5.0, amplitude: 14, phase: 0.8 },
    { size: 9,  startX: "60%", delay: 0.9,  duration: 3.6, amplitude: 20, phase: 0.2 },
    { size: 5,  startX: "72%", delay: 1.4,  duration: 4.2, amplitude: 11, phase: 0.6 },
    { size: 7,  startX: "83%", delay: 0.4,  duration: 4.8, amplitude: 16, phase: 1.2 },
    { size: 4,  startX: "92%", delay: 1.8,  duration: 3.4, amplitude: 9,  phase: 0.9 },
  ];
  return (
    React.createElement('div', { style: { position:"absolute", inset:0, pointerEvents:"none", overflow:"hidden", borderRadius:22, zIndex:0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 148}}
      , React.createElement('style', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 149}}, `
        @keyframes ballBounceLeft  { 0%,100%{transform:translateY(0px);} 50%{transform:translateY(var(--amp));} }
        @keyframes ballBounceRight { 0%,100%{transform:translateY(var(--amp));} 50%{transform:translateY(0px);} }
      `)
      , balls.map((b, i) => {
        const fromLeft = i % 2 === 0;
        return (
          React.createElement('div', { key: i, style: {
            position: "absolute",
            left: b.startX,
            top: "50%",
            marginTop: -(b.size / 2),
            width: b.size,
            height: b.size,
            borderRadius: "50%",
            background: ballColor,
            "--amp": (fromLeft ? -b.amplitude : b.amplitude) + "px",
            animation: `${fromLeft ? "ballBounceLeft" : "ballBounceRight"} ${b.duration}s ${b.delay}s ease-in-out infinite`,
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 156}} )
        );
      })
    )
  );
}

function IntroScreen({ onDone }) {
  // The intro is painted by the inline HTML shell in <body> (#renzu-intro) the
  // instant the document arrives - no React, no Babel, no CDN round-trips. React
  // only listens for the shell leaving so the app chrome can appear.
  const doneRef = useRef(false);
  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    const el = document.getElementById("renzu-intro");
    const callDone = () => { try { onDone(); } catch (_) {} };
    if (!el) { callDone(); return; }
    try { el.classList.add("is-leaving"); } catch (_) {}
    setTimeout(() => { try { el.remove(); } catch (_) {} callDone(); }, 300);
  }, [onDone]);
  useEffect(() => {
    const el = document.getElementById("renzu-intro");
    if (!el) { finish(); return; }
    // Safety net: if the inline shell timer never ran (blocked inline script),
    // finish here so the app chrome still appears.
    const t = setTimeout(finish, 1200);
    const onLeft = () => { clearTimeout(t); finish(); };
    window.addEventListener("renzu-intro-left", onLeft);
    return () => { clearTimeout(t); window.removeEventListener("renzu-intro-left", onLeft); };
  }, [finish]);
  return null;
}

function ParchmentOverlay({ scroll }) {
  if (!scroll) return null;
  return (
    React.createElement('div', { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 228}}
      /* Deep vignette — corners burn dark like old leather */
      , React.createElement('div', { style: { position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(72,38,5,0.38) 75%, rgba(45,18,2,0.62) 100%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 230}} )

      /* Top torn/burned edge */
      , React.createElement('div', { style: { position: "absolute", top: 0, left: 0, right: 0, height: 120,
        background: "linear-gradient(180deg, rgba(55,22,2,0.70) 0%, rgba(90,45,8,0.30) 40%, transparent 100%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 233}} )
      /* Bottom torn/burned edge */
      , React.createElement('div', { style: { position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
        background: "linear-gradient(0deg, rgba(55,22,2,0.70) 0%, rgba(90,45,8,0.30) 40%, transparent 100%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 236}} )
      /* Left edge shadow — parchment curling */
      , React.createElement('div', { style: { position: "absolute", top: 0, bottom: 0, left: 0, width: 60,
        background: "linear-gradient(90deg, rgba(45,18,2,0.55) 0%, rgba(90,45,8,0.18) 60%, transparent 100%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 239}} )
      /* Right edge shadow */
      , React.createElement('div', { style: { position: "absolute", top: 0, bottom: 0, right: 0, width: 60,
        background: "linear-gradient(270deg, rgba(45,18,2,0.55) 0%, rgba(90,45,8,0.18) 60%, transparent 100%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 242}} )

      /* SVG cracks layer — main crack runs through header area */
      , React.createElement('svg', { style: { position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.55 }, viewBox: "0 0 1440 900"   , preserveAspectRatio: "xMidYMid slice" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 246}}
        /* MAIN HEADER CRACK — runs through the top/header zone, prominent */
        , React.createElement('path', { d: "M 300 0 L 360 18 L 410 8 L 480 32 L 520 22 L 600 45 L 660 28 L 740 52 L 800 38 L 880 60 L 950 44 L 1040 68 L 1100 52 L 1160 72"                                         , stroke: "#3d1a00", strokeWidth: "2.8", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 248}})
        /* Branch from main header crack */
        , React.createElement('path', { d: "M 480 32 L 470 58 L 455 80 L 462 105"           , stroke: "#3d1a00", strokeWidth: "1.4", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 250}})
        , React.createElement('path', { d: "M 480 32 L 498 55 L 488 78"        , stroke: "#3d1a00", strokeWidth: "0.9", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 251}})
        , React.createElement('path', { d: "M 740 52 L 748 78 L 736 102 L 752 128"           , stroke: "#3d1a00", strokeWidth: "1.3", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 252}})
        , React.createElement('path', { d: "M 740 52 L 728 72 L 718 90"        , stroke: "#3d1a00", strokeWidth: "0.8", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 253}})
        , React.createElement('path', { d: "M 1040 68 L 1052 92 L 1040 115"        , stroke: "#3d1a00", strokeWidth: "1.1", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 254}})
        /* Left side major crack */
        , React.createElement('path', { d: "M 80 0 L 140 90 L 110 165 L 175 245 L 145 315 L 195 390 L 170 460"                    , stroke: "#3d1a00", strokeWidth: "1.8", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 256}})
        , React.createElement('path', { d: "M 140 90 L 195 125 L 218 108"        , stroke: "#3d1a00", strokeWidth: "1.0", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 257}})
        , React.createElement('path', { d: "M 175 245 L 128 268 L 112 295 L 100 318"           , stroke: "#3d1a00", strokeWidth: "0.8", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 258}})
        /* Right side crack */
        , React.createElement('path', { d: "M 1360 0 L 1298 75 L 1325 155 L 1265 238 L 1308 325 L 1255 415 L 1280 490"                    , stroke: "#3d1a00", strokeWidth: "1.6", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 260}})
        , React.createElement('path', { d: "M 1298 75 L 1235 98 L 1215 82"        , stroke: "#3d1a00", strokeWidth: "1.0", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 261}})
        /* Center crack from bottom */
        , React.createElement('path', { d: "M 620 900 L 660 812 L 638 730 L 692 648 L 668 558 L 700 480"                 , stroke: "#3d1a00", strokeWidth: "1.4", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 263}})
        , React.createElement('path', { d: "M 660 812 L 724 792 L 755 812"        , stroke: "#3d1a00", strokeWidth: "0.8", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 264}})
        /* Small scattered hairline cracks */
        , React.createElement('path', { d: "M 900 130 L 942 162 L 918 195 L 962 215"           , stroke: "#3d1a00", strokeWidth: "0.9", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 266}})
        , React.createElement('path', { d: "M 295 605 L 338 632 L 322 668"        , stroke: "#3d1a00", strokeWidth: "0.8", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 267}})
        , React.createElement('path', { d: "M 1108 682 L 1062 712 L 1082 748 L 1038 772"           , stroke: "#3d1a00", strokeWidth: "0.9", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 268}})
        , React.createElement('path', { d: "M 198 825 L 252 797 L 282 812"        , stroke: "#3d1a00", strokeWidth: "0.7", fill: "none", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 269}})
      )

      /* Age stains — water damage, foxing */
      , React.createElement('div', { style: { position: "absolute", top: "12%", left: "6%",  width: 200, height: 140, borderRadius: "60% 40% 55% 45%", background: "radial-gradient(ellipse, rgba(110,65,10,0.13) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 273}} )
      , React.createElement('div', { style: { position: "absolute", top: "55%", left: "80%", width: 160, height: 110, borderRadius: "45% 55% 40% 60%", background: "radial-gradient(ellipse, rgba(100,55,8,0.11) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 274}} )
      , React.createElement('div', { style: { position: "absolute", top: "30%", left: "85%", width: 120, height: 90,  borderRadius: "50%", background: "radial-gradient(ellipse, rgba(85,45,5,0.09) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 275}} )
      , React.createElement('div', { style: { position: "absolute", top: "72%", left: "15%", width: 180, height: 100, borderRadius: "55% 45% 60% 40%", background: "radial-gradient(ellipse, rgba(115,70,12,0.10) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 276}} )
      , React.createElement('div', { style: { position: "absolute", top: "5%",  left: "50%", width: 140, height: 80,  borderRadius: "50%", background: "radial-gradient(ellipse, rgba(90,50,8,0.08) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 277}} )
      /* Small foxing spots */
      , React.createElement('div', { style: { position: "absolute", top: "42%", left: "22%", width: 40, height: 28, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(120,75,15,0.14) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 279}} )
      , React.createElement('div', { style: { position: "absolute", top: "68%", left: "64%", width: 30, height: 22, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(105,60,10,0.12) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 280}} )
      , React.createElement('div', { style: { position: "absolute", top: "88%", left: "38%", width: 50, height: 35, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(110,65,10,0.10) 0%, transparent 70%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 281}} )
    )
  );
}

// ─── Theme Cycler Button (Light → Dark → Scroll) ──────────────────────────────
function ThemeCycler({ mode, onClick }) {
  // mode: "light" | "dark" | "scroll"
  const icons = {
    light: (
      React.createElement('svg', { width: "26", height: "26", viewBox: "0 0 100 100"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 291}}
        , React.createElement('circle', { cx: "50", cy: "50", r: "49", fill: "#111", __self: this, __source: {fileName: _jsxFileName, lineNumber: 292}} )
        , React.createElement('path', { d: "M50 1 A49 49 0 0 0 50 99 A24.5 24.5 0 0 1 50 50 A24.5 24.5 0 0 0 50 1Z"                      , fill: "#dddbd5", __self: this, __source: {fileName: _jsxFileName, lineNumber: 293}} )
        , React.createElement('circle', { cx: "50", cy: "25.5", r: "12.25", fill: "#111", __self: this, __source: {fileName: _jsxFileName, lineNumber: 294}} )
        , React.createElement('circle', { cx: "50", cy: "74.5", r: "12.25", fill: "#dddbd5", __self: this, __source: {fileName: _jsxFileName, lineNumber: 295}} )
        , React.createElement('circle', { cx: "50", cy: "50", r: "49", fill: "none", stroke: "rgba(255,255,255,0.08)", strokeWidth: "1", __self: this, __source: {fileName: _jsxFileName, lineNumber: 296}} )
      )
    ),
    dark: (
      React.createElement('svg', { width: "26", height: "26", viewBox: "0 0 100 100"   , style: { transform: "rotate(180deg)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 300}}
        , React.createElement('circle', { cx: "50", cy: "50", r: "49", fill: "#dddbd5", __self: this, __source: {fileName: _jsxFileName, lineNumber: 301}} )
        , React.createElement('path', { d: "M50 1 A49 49 0 0 0 50 99 A24.5 24.5 0 0 1 50 50 A24.5 24.5 0 0 0 50 1Z"                      , fill: "#111", __self: this, __source: {fileName: _jsxFileName, lineNumber: 302}} )
        , React.createElement('circle', { cx: "50", cy: "25.5", r: "12.25", fill: "#dddbd5", __self: this, __source: {fileName: _jsxFileName, lineNumber: 303}} )
        , React.createElement('circle', { cx: "50", cy: "74.5", r: "12.25", fill: "#111", __self: this, __source: {fileName: _jsxFileName, lineNumber: 304}} )
        , React.createElement('circle', { cx: "50", cy: "50", r: "49", fill: "none", stroke: "rgba(0,0,0,0.07)", strokeWidth: "1", __self: this, __source: {fileName: _jsxFileName, lineNumber: 305}} )
      )
    ),
    scroll: (
      React.createElement('svg', { width: "26", height: "26", viewBox: "0 0 100 100"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 309}}
        , React.createElement('circle', { cx: "50", cy: "50", r: "49", fill: "#c8a96e", __self: this, __source: {fileName: _jsxFileName, lineNumber: 310}} )
        /* Scroll icon */
        , React.createElement('rect', { x: "22", y: "28", width: "56", height: "44", rx: "6", fill: "none", stroke: "#5c3a10", strokeWidth: "5", __self: this, __source: {fileName: _jsxFileName, lineNumber: 312}} )
        , React.createElement('line', { x1: "34", y1: "42", x2: "66", y2: "42", stroke: "#5c3a10", strokeWidth: "4", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 313}} )
        , React.createElement('line', { x1: "34", y1: "54", x2: "66", y2: "54", stroke: "#5c3a10", strokeWidth: "4", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 314}} )
        , React.createElement('line', { x1: "34", y1: "64", x2: "54", y2: "64", stroke: "#5c3a10", strokeWidth: "4", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 315}} )
        /* Scroll curl */
        , React.createElement('ellipse', { cx: "22", cy: "50", rx: "8", ry: "20", fill: "none", stroke: "#5c3a10", strokeWidth: "4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 317}} )
        , React.createElement('ellipse', { cx: "78", cy: "50", rx: "8", ry: "20", fill: "none", stroke: "#5c3a10", strokeWidth: "4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 318}} )
      )
    ),
  };
  const nextLabel = mode === "light" ? "Switch to Dark" : mode === "dark" ? "Switch to Scroll" : "Switch to Light";
  const bg = mode === "scroll" ? "rgba(140,90,20,0.15)" : mode === "dark" ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)";
  return (
    React.createElement('button', { onClick: onClick, title: nextLabel,
      style: { background: "none", border: "none", cursor: "pointer", padding: 4, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, borderRadius: "50%", transition: "background 0.2s" },
      onMouseEnter: e => e.currentTarget.style.background = bg,
      onMouseLeave: e => e.currentTarget.style.background = "transparent", __self: this, __source: {fileName: _jsxFileName, lineNumber: 325}}

      , icons[mode]
    )
  );
}
// ─── Typewriter ───────────────────────────────────────────────────────────────
function Typewriter({ text, color, streaming, font }) {
  // Renders Ask Ren Zu output with basic markdown support so users don't see raw **asterisks**.
  const [displayed, setDisplayed] = useState("");
  const prevText = useRef("");

  function renderInlineMarkdown(line, keyPrefix) {
    // Ask Ren Zu: keep answers readable, but disable bold rendering.
    // **strength** now becomes plain "strength" instead of a tight bold cluster.
    // Simple italics are preserved for gentle emphasis.
    const parts = [];
    const cleanedLine = String(line || "").replace(/\*\*([^*]+)\*\*/g, "$1");
    const regex = /\*([^*]+)\*/g;
    let last = 0;
    let match;

    while ((match = regex.exec(cleanedLine)) !== null) {
      if (match.index > last) parts.push(cleanedLine.slice(last, match.index));
      parts.push(
        React.createElement('em', { key: `${keyPrefix}-i-${match.index}`, style: { fontStyle: "italic" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 353}}
          , match[1]
        )
      );
      last = regex.lastIndex;
    }

    if (last < cleanedLine.length) parts.push(cleanedLine.slice(last));
    return parts;
  }

  function renderMarkdown(content) {
    const cleaned = String(content || "")
      .replace(/\r\n/g, "\n")
      // Trim accidental spaces inside bold markers without deleting real word spacing.
      .replace(/\*\*\s+([^*]*?)\s*\*\*/g, "**$1**");

    const blocks = cleaned
      .split(/\n{2,}/)
      .map(p => p.trim())
      .filter(Boolean);

    if (blocks.length === 0) return null;

    return blocks.map((block, i) => {
      const lines = block.split(/\n/).map(x => x.trim()).filter(Boolean);
      const isList = lines.every(line => /^([-•*]|\d+\.)\s+/.test(line));

      if (isList) {
        return (
          React.createElement('ul', { key: `md-ul-${i}`, style: { margin: "0 0 12px 1.2em", padding: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 383}}
            , lines.map((line, j) => (
              React.createElement('li', { key: `md-li-${i}-${j}`, style: { marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 385}}
                , renderInlineMarkdown(line.replace(/^([-•*]|\d+\.)\s+/, ""), `li-${i}-${j}`)
              )
            ))
          )
        );
      }

      return (
        React.createElement('p', { key: `md-p-${i}`, style: { margin: i === 0 ? "0 0 12px" : "12px 0", lineHeight: 1.9 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 394}}
          , renderInlineMarkdown(lines.join(" "), `p-${i}`)
        )
      );
    });
  }

  useEffect(() => {
    if (streaming) {
      setDisplayed(text);
      prevText.current = text;
      return;
    }
    if (!text) { setDisplayed(""); prevText.current = ""; return; }
    if (text === prevText.current) return;
    prevText.current = text;
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      i += 6;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 8);
    return () => clearInterval(interval);
  }, [text, streaming]);

  return (
    React.createElement('div', { style: { color, fontFamily: font || "'IM Fell English', 'Palatino Linotype', Georgia, serif", fontSize: 14, lineHeight: 1.9 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 421}}
      , renderMarkdown(displayed)
    )
  );
}
function highlight(text, q) {
  if (!q) return text;
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
  return parts.map((p, i) => p.toLowerCase() === q.toLowerCase()
    ? React.createElement('mark', { key: i, style: { background: 'rgba(212,168,60,0.45)', color: 'inherit', borderRadius: 2, padding: '0 1px' }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 430}}, p)
    : p
  );
}

// Theme-aware highlight — scroll mode uses a darker mark so it contrasts against parchment
function highlightThemed(text, q, S, D) {
  if (!q) return text;
  const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
  const bg = S ? 'rgba(80,38,4,0.55)' : D ? 'rgba(200,180,255,0.35)' : 'rgba(212,168,60,0.45)';
  const color = S ? '#f5e6c8' : 'inherit';
  return parts.map((p, i) => p.toLowerCase() === q.toLowerCase()
    ? React.createElement('mark', { key: i, style: { background: bg, color, borderRadius: 2, padding: '0 1px' }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 442}}, p)
    : p
  );
}

// ─── Gu Worm collection (lore-accurate pools) ─────────────────────────────────
const GU_POOL = {
  gu_master: [
    { id: "hope",          name: "Hope Gu",              symbol: "光", lore: "The light that drives back the Predicaments." },
    { id: "strength",      name: "Strength Gu",          symbol: "力", lore: "Trades youth for the body's power." },
    { id: "self",          name: "Self Gu",              symbol: "己", lore: "Found only by staring at the stars in silence." },
    { id: "attitude",      name: "Attitude Gu",          symbol: "面", lore: "The mask worn by the heart." },
    { id: "belief",        name: "Belief Gu",            symbol: "念", lore: "A quiet force that lets the heart stand firm." },
    { id: "suspicion",     name: "Suspicion Gu",         symbol: "疑", lore: "Doubt that divides paths before a step is taken." },
    { id: "reputation",    name: "Reputation Gu",        symbol: "名", lore: "Voice without sound; a bridge without pillars." },
    { id: "vanity",        name: "Vanity Gu",            symbol: "虚", lore: "A hollow shell that can burn reason into ash." },
    { id: "fear",          name: "Fear Gu",              symbol: "惧", lore: "More frightening than death when it rules the heart." },
    { id: "betrayal",      name: "Betrayal Gu",          symbol: "叛", lore: "A blade that first turns against trust." },
    { id: "loyalty",       name: "Loyalty Gu",           symbol: "忠", lore: "A chain, a vow, and sometimes a cage." },
    { id: "wealth",        name: "Wealth Gu",            symbol: "财", lore: "A glittering promise that weighs on the miniman's road." },
    { id: "memory",        name: "Memory Gu",            symbol: "忆", lore: "Preserves a trace that would otherwise fade from the heart." },
    { id: "insight",       name: "Insight Gu",           symbol: "悟", lore: "A small flash of understanding born from attention." },
    { id: "sound",         name: "Sound Gu",             symbol: "音", lore: "Carries words through silence and lets stories travel." },
    { id: "self_cog",      name: "Self-Cognition Gu",    symbol: "觉", lore: "The wings of freedom, born of one's own mind." },
  ],
  gu_immortal: [
    { id: "wisdom",        name: "Wisdom Gu",            symbol: "智", lore: "The crystallization of cognition itself." },
    { id: "faith",         name: "Faith Gu",             symbol: "信", lore: "The eternal light that pierces Luo Po Valley." },
    { id: "fire",          name: "Fire Gu",              symbol: "火", lore: "Burns anything; lights the darkest heaven." },
    { id: "rules",         name: "Rules Gu",             symbol: "规", lore: "Captures any Gu whose name is spoken aloud." },
    { id: "regulations",   name: "Regulation Gu",        symbol: "矩", lore: "Square to Rules' round. Together, one net." },
    { id: "courage",       name: "Courage Gu",           symbol: "勇", lore: "Drives back the Suffering Gu from any road." },
    { id: "guts",          name: "Guts Gu",              symbol: "胆", lore: "What courage becomes when it must survive suffering." },
    { id: "success",       name: "Success Gu",           symbol: "成", lore: "The one stone hidden among countless failures." },
    { id: "failure",       name: "Failure Gu",           symbol: "败", lore: "The mother of success and the threat of losing oneself." },
    { id: "unexpected",    name: "Unexpected Gu",        symbol: "奇", lore: "The accident that turns death back toward life." },
    { id: "meaning",       name: "Meaning Gu",           symbol: "义", lore: "Not found in the world until a human creates it." },
    { id: "life",          name: "Life Gu",              symbol: "生", lore: "A blue gem from the sea where all living beings begin." },
    { id: "love",          name: "Love Gu",              symbol: "爱", lore: "Unreasonable, cruel, and powerful beyond wisdom." },
    { id: "cognition",     name: "Cognition Gu",         symbol: "认", lore: "Mother of wisdom and the light of understanding." },
    { id: "perseverance",  name: "Perseverance Gu",      symbol: "恒", lore: "A ladder grown from effort, step by step." },
    { id: "freedom",       name: "Freedom Gu",           symbol: "自", lore: "The desired Gu that resists every shackle." },
    { id: "divine_travel", name: "Divine Travel Gu",     symbol: "游", lore: "Takes you anywhere — but only when you are drunk." },
    { id: "fixed_travel",  name: "Fixed Immortal Travel Gu", symbol: "定", lore: "Divine Travel refined into a chosen destination." },
  ],
  venerable: [
    { id: "fate",          name: "Fate Gu",              symbol: "命", lore: "The greatest path. Fate binds all beneath heaven." },
    { id: "sovereign",     name: "Sovereign Immortal Gu", symbol: "尊", lore: "Controls fate itself; the supreme Gu." },
    { id: "star_fragment", name: "Star Fragment Gu",     symbol: "星", lore: "Eight-sided diamonds gathered from Blue Heaven." },
    { id: "river_time",    name: "River of Time Gu",     symbol: "时", lore: "All moments flow through it; all moments can be frozen." },
    { id: "longevity",     name: "Longevity Gu",         symbol: "寿", lore: "The pursuit of every mortal; the bane of every immortal." },
    { id: "dream",         name: "Dream Realm Gu",       symbol: "梦", lore: "Born of Ren Zu's sacrifice; lives in every sleeper." },
    { id: "destiny",       name: "Destiny Gu",           symbol: "宿", lore: "The road left behind when fate moves through life and death." },
    { id: "heavenly_secret", name: "Heavenly Secret Gu",  symbol: "天", lore: "A veiled whisper from heaven's hidden arrangements." },
  ],
};
const CODEX_GU_META = {
  hope:              { appGate: "gu_master", publicRank: "Rank 1; unknown immortal rank", publicPath: "Human Path / Legendary Gu", sourceStatus: "confirmed_public" },
  strength:          { appGate: "venerable", publicRank: "Rank 6-9; public page also marks Rank 9", publicPath: "Strength Path / Legendary Gu", sourceStatus: "confirmed_public" },
  self:              { appGate: "venerable", publicRank: "Legendary / Unranked", publicPath: "Human Path apex", sourceStatus: "confirmed_legends_mythos" },
  attitude:          { appGate: "gu_immortal", publicRank: "Current Rank 8", publicPath: "Wisdom Path", sourceStatus: "confirmed_public" },
  belief:            { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  suspicion:         { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  reputation:        { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Qi Path notes", sourceStatus: "confirmed_legends_mythos" },
  vanity:            { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Offensive", sourceStatus: "confirmed_legends_mythos" },
  fear:              { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  betrayal:          { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  loyalty:           { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  wealth:            { appGate: "gu_master", publicRank: "Rank 5-6", publicPath: "Human Path", sourceStatus: "confirmed_public" },
  memory:            { appGate: "hold", publicRank: "Rank 1-5", publicPath: "Wisdom Path; standard cultivation Gu", sourceStatus: "hold_non_legends_codex" },
  insight:           { appGate: "hold", publicRank: "Rank 6", publicPath: "Wisdom Path; standard cultivation Gu", sourceStatus: "hold_non_legends_codex" },
  sound:             { appGate: "hold", publicRank: "Rank 1-5", publicPath: "Sound Path; standard cultivation Gu", sourceStatus: "hold_non_legends_codex" },
  self_cog:          { appGate: "hold", publicRank: "Rank 6", publicPath: "Wisdom Path; standard cultivation Gu", sourceStatus: "hold_non_legends_codex" },
  wisdom:            { appGate: "gu_immortal", publicRank: "Rank 6-9; current Rank 8", publicPath: "Wisdom Path / Support / Legendary Gu", sourceStatus: "confirmed_public" },
  faith:             { appGate: "gu_immortal", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  fire:              { appGate: "venerable", publicRank: "Rank 9", publicPath: "Fire Path / Legendary Immortal Gu", sourceStatus: "confirmed_public" },
  rules:             { appGate: "venerable", publicRank: "Legendary / Unranked", publicPath: "Rule Path progenitor", sourceStatus: "confirmed_legends_mythos" },
  regulations:       { appGate: "venerable", publicRank: "Legendary / Unranked", publicPath: "Rule Path progenitor", sourceStatus: "confirmed_legends_mythos", publicName: "Regulation Gu" },
  courage:           { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  guts:              { appGate: "gu_master", publicRank: "Mortal", publicPath: "Human Path", sourceStatus: "confirmed_public" },
  success:           { appGate: "gu_immortal", publicRank: "Legendary / Unranked", publicPath: "Human Path / Cheng Bai Mountain", sourceStatus: "confirmed_legends_mythos" },
  failure:           { appGate: "gu_master", publicRank: "Legendary / Unranked", publicPath: "Human Path / Cheng Bai Mountain", sourceStatus: "confirmed_legends_mythos" },
  unexpected:        { appGate: "gu_immortal", publicRank: "Legendary / Unranked", publicPath: "Wisdom Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  meaning:           { appGate: "gu_immortal", publicRank: "Legendary / Unranked", publicPath: "Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  life:              { appGate: "gu_immortal", publicRank: "Legendary / Unranked", publicPath: "Human Path / Life concept", sourceStatus: "confirmed_legends_mythos" },
  love:              { appGate: "venerable", publicRank: "Current Rank 9", publicPath: "Wisdom Path / Emotion Path / Legendary Gu", sourceStatus: "confirmed_public" },
  cognition:         { appGate: "gu_immortal", publicRank: "Legendary / Unranked", publicPath: "Wisdom/Human Path / Legends Mythos", sourceStatus: "confirmed_legends_mythos" },
  perseverance:      { appGate: "gu_immortal", publicRank: "Rank 7", publicPath: "Human Path", sourceStatus: "confirmed_public" },
  freedom:           { appGate: "venerable", publicRank: "Legendary / Unranked", publicPath: "Human Path / Endgame desire", sourceStatus: "confirmed_legends_mythos" },
  divine_travel:     { appGate: "gu_immortal", publicRank: "Rank 6", publicPath: "Space Path / Movement", sourceStatus: "confirmed_public" },
  fixed_travel:      { appGate: "gu_immortal", publicRank: "Rank 6-8; current Rank 7", publicPath: "Space Path / Movement", sourceStatus: "confirmed_public" },
  fate:              { appGate: "venerable", publicRank: "Rank 9 peak / public range Rank 6-9", publicPath: "Heaven Path", sourceStatus: "confirmed_public_endgame" },
  sovereign:         { appGate: "hold", publicRank: "Rank 9", publicPath: "Human Path / Heaven Path; modern era", sourceStatus: "hold_non_legends_codex" },
  star_fragment:     { appGate: "hold", publicRank: "Rank 1-5", publicPath: "Star Path; standard cultivation Gu", sourceStatus: "hold_non_legends_codex" },
  river_time:        { appGate: "hold", publicRank: "N/A; equivalent depth to Rank 9", publicPath: "Time Path secluded domain, not a Gu", sourceStatus: "hold_not_a_gu" },
  longevity:         { appGate: "gu_master", publicRank: "Rank 1-5 / Unranked in Legends usage", publicPath: "Heaven Path", sourceStatus: "confirmed_public_name_variant", publicName: "Lifespan Gu" },
  dream:             { appGate: "hold", publicRank: "N/A", publicPath: "Dream Path environmental manifestation, not a Gu", sourceStatus: "hold_not_a_gu" },
  destiny:           { appGate: "hold", publicRank: "Rank 10 theoretical", publicPath: "Fate + Human Path conceptual upgrade", sourceStatus: "hold_endgame_theoretical_not_legends_chapter" },
  heavenly_secret:   { appGate: "hold", publicRank: "Rank 7-9; current Rank 9", publicPath: "Wisdom Path / Heaven Path / Investigative", sourceStatus: "hold_non_legends_codex" },
};
const GU_POOL_ORDERED = [
  ...GU_POOL.gu_master,
  ...GU_POOL.gu_immortal,
  ...GU_POOL.venerable,
]
  .map(g => {
    const meta = CODEX_GU_META[g.id] || {};
    return { ...g, ...meta, tier: meta.appGate || "gu_master", name: meta.publicName || g.name };
  })
  .filter(g => g.tier !== "hold");
const GU_BY_ID = Object.fromEntries([
  ...GU_POOL.gu_master,
  ...GU_POOL.gu_immortal,
  ...GU_POOL.venerable,
].map(g => {
  const meta = CODEX_GU_META[g.id] || {};
  const enriched = { ...g, ...meta, tier: meta.appGate || "gu_master", name: meta.publicName || g.name };
  return [g.id, enriched];
}));
const CHAPTER_GU_UNLOCKS = {
  "1": ["hope", "strength"],
  "2": ["rules", "regulations"],
  "3": ["attitude", "belief", "suspicion"],
  "4 & 5": ["attitude", "self"],
  "6": ["faith"],
  "7": ["divine_travel"],
  "8": ["reputation"],
  "9": ["vanity", "fire"],
  "10 & 11": ["divine_travel", "fixed_travel"],
  "12": ["courage", "guts"],
  "13": ["love", "success"],
  "14": ["failure"],
  "15": ["unexpected", "meaning"],
  "16": ["life", "wisdom"],
  "17": ["self", "self_cog"],
  "18": ["fire"],
  "19": ["dream"],
  "20": ["dream"],
  "21": ["destiny"],
  "22": ["perseverance"],
  "23": ["failure"],
  "24": ["freedom"],
  "25": ["fear"],
  "26": ["betrayal", "loyalty"],
  "27": ["love", "courage"],
  "28": ["wealth"],
  "30": ["perseverance"],
  "31": ["wealth"],
  "32": ["fate"],
  "33": ["freedom"],
  "34": ["fate", "freedom"],
  "35": ["freedom"],
  "36": ["strength"],
  "38": ["strength", "fear"],
  "39": ["hope"],
  "40": ["perseverance"],
};
function mergeGuCollections(...groups) {
  const map = new Map();
  groups.flat().filter(Boolean).forEach(g => {
    if (!g.id) return;
    const base = GU_BY_ID[g.id] || {};
    // Canonical Codex metadata must override older saved entries.
    // This prevents old saved tiers (e.g. Regulation Gu saved as Gu Immortal)
    // from hiding cards in their corrected path.
    map.set(g.id, {
      ...g,
      ...base,
      status: g.status,
      refinement: g.refinement,
      discoveredAt: g.discoveredAt,
      tracedAt: g.tracedAt,
      refinedAt: g.refinedAt,
      source: g.source,
      requiredRealm: g.requiredRealm,
      tier: base.tier || g.tier || "gu_master"
    });
  });
  return Array.from(map.values()).sort((a, b) => {
    const ai = GU_POOL_ORDERED.findIndex(g => g.id === a.id);
    const bi = GU_POOL_ORDERED.findIndex(g => g.id === b.id);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
}
function realmRank(tier) {
  if (tier === "venerable") return 4;
  if (tier === "gu_immortal") return 3;
  if (tier === "gu_master") return 2;
  return 1;
}
function guRequiredRank(gu) {
  if (!gu) return 999;
  if (gu.tier === "hold") return 999;
  if (gu.tier === "venerable") return 4;
  if (gu.tier === "gu_immortal") return 3;
  // Common/Gu Master Codex can awaken for all readers through reading.
  return 1;
}
function realmLabelFromRank(rank) {
  if (rank >= 4) return "Venerable";
  if (rank >= 3) return "Gu Immortal";
  if (rank >= 2) return "Gu Master";
  return "Mortal";
}
function requiredRealmLabel(gu) {
  return realmLabelFromRank(guRequiredRank(gu));
}
function codexStatus(entry) {
  if (!entry) return "unknown";
  return entry.status === "trace" ? "trace" : "refined";
}
function codexIsRefined(entry) {
  return codexStatus(entry) === "refined";
}
function codexEffectiveStatus(entry, currentTier = "mortal") {
  if (!entry) return "unknown";
  const base = GU_BY_ID[entry.id] || entry;
  const savedStatus = codexStatus(entry);
  // Old saved data may say a high-realm Gu was refined before the gates existed.
  // Display it as a trace until the reader's current realm can actually refine it.
  if (savedStatus === "refined" && guRequiredRank(base) > realmRank(currentTier)) return "trace";
  return savedStatus;
}
function codexIsEffectivelyRefined(entry, currentTier = "mortal") {
  return codexEffectiveStatus(entry, currentTier) === "refined";
}

// ─── Billing / Paywall Modal — support audio before use ───────────────────────
function TreasureYellowHeaven({ open, onClose, onUnlock, deviceId, D, S, getAuthHeaders, currentTier }) {
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [cryptoPlan, setCryptoPlan] = useState("gu_master");
  const [cryptoHash, setCryptoHash] = useState("");
  const [cryptoLoading, setCryptoLoading] = useState(false);
  const [cryptoMsg, setCryptoMsg] = useState("");
  const [cryptoErr, setCryptoErr] = useState("");
  const [cryptoOpen, setCryptoOpen] = useState(false);
  const [tokenOpen, setTokenOpen] = useState(false);
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,220,150,0.28)" : S ? "rgba(120,80,20,0.58)" : "rgba(0,0,0,0.24)";
  const surface = D ? "rgba(8,8,10,0.96)" : S ? "rgba(245,230,200,0.96)" : "rgba(255,255,255,0.98)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const USDT_TRC20_ADDRESS = "TBnjQq7kCuF3NBYMQcniF2pzVVLfEnMmEU";
  const CRYPTO_PLANS = {
    gu_master: { label: "Gu Master", amount: "5 USDT" },
    gu_immortal: { label: "Gu Immortal", amount: "10 USDT" },
    venerable: { label: "Venerable", amount: "30 USDT" },
  };

  function tierRankValue(value) {
    switch (value) {
      case "venerable": return 4;
      case "gu_immortal": return 3;
      case "gu_master": return 2;
      default: return 1;
    }
  }

  function tierState(tierKey) {
    const current = currentTier || "mortal";
    const isCurrent = current === tierKey;
    const isIncluded = tierRankValue(current) > tierRankValue(tierKey);
    return { isCurrent, isIncluded, isOwned: isCurrent || isIncluded };
  }

  async function tryUnlock() {
    const clean = code.trim().toLowerCase();
    // Backend redeem for real realm tokens and private owner grants.
    try {
      const authHeaders = getAuthHeaders ? await getAuthHeaders() : {};

      const res = await fetch("/api/redeem-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify({ deviceId, code: clean }),
      });
      const data = await res.json();
      if (data.success) {
        setError("");
        onUnlock(data.tier, { skipAnimation: !!data.skipAnimation });
      } else if (data.loginRequired || res.status === 401) {
        setError(data.error || "Bind your soul before redeeming heavenly treasure.");
      } else {
        setError(data.error || "Invalid token.");
      }
    } catch (err) {
      setError("Heaven is unreachable. Try again shortly.");
    }
  }

  function copyCrypto() {
    _optionalChain([navigator, 'access', _2 => _2.clipboard, 'optionalAccess', _3 => _3.writeText, 'call', _4 => _4(USDT_TRC20_ADDRESS), 'access', _5 => _5.then, 'call', _6 => _6(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }), 'access', _7 => _7.catch, 'call', _8 => _8(() => {})]);
  }

  async function verifyCryptoPayment() {
    const txHash = cryptoHash.trim();

    setCryptoErr("");
    setCryptoMsg("");

    if (!txHash) {
      setCryptoErr("Paste your TRON transaction hash first.");
      return;
    }

    setCryptoLoading(true);

    try {
      const authHeaders = getAuthHeaders ? await getAuthHeaders() : {};

      const res = await fetch("/api/verify-crypto-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify({
          deviceId,
          plan: cryptoPlan,
          txHash
        })
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not verify this transaction.");
      }

      setCryptoMsg("On-chain offering verified. Realm ascension complete.");
      setCryptoHash("");
      onUnlock(data.tier || cryptoPlan);
    } catch (err) {
      setCryptoErr(err.message || "Could not verify this transaction yet.");
    } finally {
      setCryptoLoading(false);
    }
  }

  const REALM_SIGILS = {
    mortal: { glyph: "凡", ring: "#8a6b32", glow: "rgba(138,107,50,0.25)" },
    gu_master: { glyph: "蛊", ring: "#d8a34d", glow: "rgba(216,163,77,0.35)" },
    gu_immortal: { glyph: "仙", ring: "#62e8ff", glow: "rgba(98,232,255,0.30)" },
    venerable: { glyph: "尊", ring: "#ffd36a", glow: "rgba(255,211,106,0.42)" },
  };

  function RealmSeal({ type, strong }) {
    const cfg = REALM_SIGILS[type] || REALM_SIGILS.mortal;
    return (
      React.createElement('span', { style: {
        width: 38,
        height: 38,
        borderRadius: "50%",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        color: strong ? "#fff7df" : cfg.ring,
        fontFamily: headFont,
        fontSize: 18,
        fontWeight: 800,
        lineHeight: 1,
        background: strong
          ? `radial-gradient(circle at 50% 34%, rgba(255,255,245,0.28), ${cfg.glow} 42%, rgba(10,8,6,0.42) 100%)`
          : D
            ? "rgba(255,255,255,0.04)"
            : S
              ? "rgba(139,94,26,0.08)"
              : "rgba(0,0,0,0.035)",
        border: `1px solid ${cfg.ring}`,
        boxShadow: `0 0 18px ${cfg.glow}, inset 0 1px 0 rgba(255,255,255,0.16)`,
        textShadow: `0 0 10px ${cfg.glow}`,
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 803}}, cfg.glyph)
    );
  }

  const Tier = ({ title, realm, price, desc, icon, primary, href, onClick }) => {
    const state = tierState(icon);
    const active = state.isCurrent;
    const included = state.isIncluded;
    return (
    React.createElement('div', { style: {
      padding: "14px 16px", borderRadius: 16,
      border: `1px solid ${active ? borderStrong : primary ? border : "transparent"}`,
      background: active
        ? (D ? "linear-gradient(180deg, rgba(216,163,77,0.16), rgba(255,255,255,0.045))" : S ? "linear-gradient(180deg, rgba(139,94,26,0.22), rgba(139,94,26,0.10))" : "linear-gradient(180deg, rgba(216,163,77,0.14), rgba(0,0,0,0.035))")
        : primary
          ? (D ? "rgba(255,255,255,0.07)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.05)")
          : (D ? "rgba(255,255,255,0.03)" : S ? "rgba(139,94,26,0.10)" : "rgba(0,0,0,0.03)"),
      boxShadow: active ? (D ? "0 0 22px rgba(216,163,77,0.18), inset 0 1px 0 rgba(255,255,255,0.08)" : "0 0 22px rgba(139,94,26,0.10), inset 0 1px 0 rgba(255,255,255,0.50)") : "none",
      textAlign: "left",
    }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 835}}
      , React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 846}}
        , React.createElement(RealmSeal, { type: icon, strong: primary || active, __self: this, __source: {fileName: _jsxFileName, lineNumber: 847}} )
        , React.createElement('div', { style: { flex: 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 848}}
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 13, fontWeight: 700, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 849}}, title)
          , React.createElement('div', { style: { fontSize: 10, color: textDim, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 2 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 850}}, realm)
          , React.createElement('div', { style: { fontSize: 11, color: textDim, marginTop: 2 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 851}}, desc)
        )
        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 14, fontWeight: 700, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 853}}, price)
      )
      , state.isOwned ? (
        React.createElement('button', { onClick: onClick || (() => {}),
          disabled: true,
          style: {
            width: "100%", padding: "9px 16px", borderRadius: 12,
            background: active ? (D ? "rgba(216,163,77,0.16)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.07)") : "transparent",
            color: active ? text : textDim, fontFamily: headFont, fontSize: 12, fontWeight: 700,
            border: `1px solid ${active ? borderStrong : border}`,
            cursor: "default",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 856}}
          , active ? "Current Realm" : "Included"
        )
      ) : href ? (
        React.createElement('a', { href: href, target: "_blank", rel: "noopener noreferrer" ,
          style: {
            display: "block", textAlign: "center", padding: "9px 16px", borderRadius: 12,
            background: primary ? (S ? "#c79a3b" : D ? "rgba(255,255,255,0.13)" : "#1a1a1a") : "transparent",
            color: primary ? (S ? "#1f0f02" : "#fff") : text, fontFamily: headFont, fontSize: 12, fontWeight: 600,
            border: `1px solid ${border}`, textDecoration: "none", transition: "transform 0.15s",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 870}}, "Pay with Flutterwave"

        )
      ) : (
        React.createElement('button', { onClick: onClick,
          style: {
            width: "100%", padding: "9px 16px", borderRadius: 12,
            background: "transparent", color: text, fontFamily: headFont, fontSize: 12, fontWeight: 600,
            border: `1px solid ${border}`, cursor: "pointer",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 880}}, "Current State"

        )
      )
    )
    );
  };

  return (
    React.createElement('div', { style: {
      position: "fixed", inset: 0, zIndex: 10000,
      background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
      animation: "fadeUp 0.22s ease",
    }, onClick: onClose, __self: this, __source: {fileName: _jsxFileName, lineNumber: 894}}
      , React.createElement('div', { onClick: e => e.stopPropagation(), style: {
        width: "min(430px, calc(100vw - 24px))", maxHeight: "min(86dvh, 760px)", overflow: "auto",
        background: surface, border: `1px solid ${border}`, borderRadius: 26,
        boxShadow: "0 28px 90px rgba(0,0,0,0.50), 0 0 0 1px rgba(255,255,255,0.04)",
        padding: "22px 18px 18px", textAlign: "center", position: "relative",
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 900}}
        , React.createElement('button', { onClick: onClose, style: {
          position: "absolute", top: 12, right: 14, width: 32, height: 32, borderRadius: "50%",
          background: "transparent", border: "none", color: textDim, fontSize: 18, cursor: "pointer",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 906}}, "✕")

        , React.createElement('div', { style: { fontSize: 30, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 911}}, "🏛️")
        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 18, fontWeight: 700, color: text, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 912}}, "Treasure Yellow Heaven"

        )
        , React.createElement('div', { style: { fontSize: 12.2, color: textDim, lineHeight: 1.5, marginBottom: 14, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 915}}, "Choose a payment path, verify a crypto transaction, or redeem a Realm Token. Purchases require sign-in so your realm follows your account across devices."

        )

        , React.createElement('div', { style: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 919}}
          , React.createElement(Tier, {
            title: "Mortal",
            realm: "Free Realm" ,
            price: "Free",
            desc: "2 narrations + 3 chats per day. Resets at midnight."         ,
            icon: "mortal",
            onClick: () => {}, __self: this, __source: {fileName: _jsxFileName, lineNumber: 920}}
          )

          , React.createElement('div', { style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            margin: "2px 2px -2px",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 929}}
            , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 936}}, "Card / Bank Payment"

            )
            , React.createElement('div', { style: { fontSize: 10, color: textDim, fontFamily: "Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 939}}, "Flutterwave"

            )
          )

          , React.createElement(Tier, {
            title: "Gu Master" ,
            realm: "42 Narrations + 100 Chats"    ,
            price: "$4.99 one-time" ,
            desc: "Full book + 5 extra narrations. 100 Ask Ren Zu questions."          ,
            icon: "gu_master",
            primary: true,
            href: `https://flutterwave.com/pay/ivirsw2dc4bm?deviceId=${encodeURIComponent(deviceId || '')}&plan=gu_master`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 944}}
          )
          , React.createElement(Tier, {
            title: "Gu Immortal" ,
            realm: "500 Narrations + Unlimited Chat"    ,
            price: "$9.99 one-time" ,
            desc: "Listen to the entire book 11+ times. Unlimited Ask Ren Zu."          ,
            icon: "gu_immortal",
            primary: true,
            href: `https://flutterwave.com/pay/c6h0pfa6oisd?deviceId=${encodeURIComponent(deviceId || '')}&plan=gu_immortal`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 953}}
          )
          , React.createElement(Tier, {
            title: "Venerable",
            realm: "Everything Forever" ,
            price: "$29.99 one-time" ,
            desc: "Unlimited narrations + chat. Supreme supporter."     ,
            icon: "venerable",
            primary: true,
            href: `https://flutterwave.com/pay/rhmf6ndvpanr?deviceId=${encodeURIComponent(deviceId || '')}&plan=venerable`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 962}}
          )

          , React.createElement('div', { style: {
            borderRadius: 16,
            border: `1px solid ${border}`,
            background: D ? "rgba(255,255,255,0.025)" : S ? "rgba(139,94,26,0.055)" : "rgba(0,0,0,0.02)",
            overflow: "hidden",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 972}}
            , React.createElement('button', { onClick: () => setCryptoOpen(o => !o), style: {
              width: "100%",
              padding: "12px 14px",
              border: "none",
              background: "transparent",
              color: text,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
              fontFamily: headFont,
              textAlign: "left",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 978}}
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 992}}
                , React.createElement('span', { style: { display: "block", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 993}}, "Crypto Payment" )
                , React.createElement('span', { style: { display: "block", fontSize: 10, color: textDim, marginTop: 3, fontFamily: "Georgia, serif", letterSpacing: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 994}}, "USDT TRC-20 · Auto verify"    )
              )
              , React.createElement('span', { style: { color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 996}}, cryptoOpen ? "▲" : "▼")
            )

            , cryptoOpen && (
              React.createElement('div', { style: { padding: "0 12px 13px", textAlign: "left" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1000}}
                , React.createElement('button', { onClick: copyCrypto,
                  style: {
                    width: "100%",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    padding: "10px 14px", borderRadius: 12, border: `1px solid ${border}`,
                    background: "transparent", color: text, fontFamily: headFont, fontSize: 11.5, cursor: "pointer",
                    marginBottom: 8,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1001}}
                  , copied ? "✓ USDT TRC-20 wallet copied" : "₮ Copy USDT TRC-20 Wallet"
                )
                , React.createElement('div', { style: {
                  padding: "8px 10px",
                  borderRadius: 12,
                  border: `1px dashed ${border}`,
                  color: textDim,
                  fontSize: 10.5,
                  lineHeight: 1.45,
                  wordBreak: "break-all",
                  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
                  background: D ? "rgba(255,255,255,0.025)" : S ? "rgba(139,94,26,0.06)" : "rgba(0,0,0,0.025)",
                  marginBottom: 10,
                }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1011}}, "USDT TRC-20 · "
                     , USDT_TRC20_ADDRESS
                )

                , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: textDim, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1026}}, "Choose realm"

                )
                , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1029}}
                  , Object.entries(CRYPTO_PLANS).map(([key, plan]) => {
                    const active = cryptoPlan === key;
                    return (
                      React.createElement('button', { key: key, onClick: () => { setCryptoPlan(key); setCryptoErr(""); setCryptoMsg(""); }, style: {
                        padding: "8px 6px",
                        borderRadius: 10,
                        border: `1px solid ${active ? borderStrong || border : border}`,
                        background: active
                          ? (D ? "rgba(216,163,77,0.16)" : S ? "rgba(139,94,26,0.20)" : "rgba(0,0,0,0.075)")
                          : "transparent",
                        color: text,
                        cursor: "pointer",
                        fontFamily: headFont,
                        fontSize: 9.5,
                        lineHeight: 1.35,
                      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1033}}
                        , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1046}}, plan.label)
                        , React.createElement('div', { style: { color: textDim, fontFamily: "Georgia, serif", fontSize: 10, marginTop: 2 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1047}}, plan.amount)
                      )
                    );
                  })
                )
                , React.createElement('div', { style: { fontSize: 10.5, color: textDim, lineHeight: 1.55, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1052}}, "Send the selected USDT amount on TRON (TRC-20), then paste the transaction hash below."

                )
                , React.createElement('input', {
                  value: cryptoHash,
                  onChange: e => { setCryptoHash(e.target.value); setCryptoErr(""); setCryptoMsg(""); },
                  placeholder: "Paste TRON transaction hash"   ,
                  style: {
                    width: "100%",
                    boxSizing: "border-box",
                    padding: "9px 11px",
                    borderRadius: 12,
                    fontSize: 12,
                    background: D ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                    border: `1px solid ${cryptoErr ? "tomato" : border}`,
                    color: text,
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
                    outline: "none",
                    marginBottom: 8,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1055}}
                )
                , React.createElement('button', { onClick: verifyCryptoPayment, disabled: cryptoLoading || !cryptoHash.trim(), style: {
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 12,
                  border: `1px solid ${border}`,
                  background: cryptoLoading || !cryptoHash.trim()
                    ? (D ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)")
                    : (D ? "rgba(216,163,77,0.16)" : S ? "rgba(139,94,26,0.22)" : "rgba(0,0,0,0.10)"),
                  color: cryptoLoading || !cryptoHash.trim() ? textDim : text,
                  cursor: cryptoLoading || !cryptoHash.trim() ? "not-allowed" : "pointer",
                  fontFamily: headFont,
                  fontSize: 11.5,
                  fontWeight: 600,
                }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1073}}
                  , cryptoLoading ? "Verifying on-chain…" : "Verify Offering"
                )
                , cryptoErr && React.createElement('div', { style: { fontSize: 10.5, color: "tomato", marginTop: 7, lineHeight: 1.45 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1089}}, cryptoErr)
                , cryptoMsg && React.createElement('div', { style: { fontSize: 10.5, color: D ? "#d8f0d8" : "#355b1f", marginTop: 7, lineHeight: 1.45 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1090}}, cryptoMsg)
              )
            )
          )
        )

        , React.createElement('div', { style: { height: 1, background: border, margin: "8px 0 12px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1096}} )

        , React.createElement('div', { style: {
          borderRadius: 16,
          border: `1px solid ${border}`,
          background: D ? "rgba(255,255,255,0.025)" : S ? "rgba(139,94,26,0.055)" : "rgba(0,0,0,0.02)",
          overflow: "hidden",
          marginBottom: 10,
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1098}}
          , React.createElement('button', { onClick: () => setTokenOpen(o => !o), style: {
            width: "100%",
            padding: "11px 14px",
            border: "none",
            background: "transparent",
            color: text,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            fontFamily: headFont,
            textAlign: "left",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1105}}
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1119}}
              , React.createElement('span', { style: { display: "block", fontSize: 10.5, letterSpacing: "0.12em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1120}}, "Realm Token" )
              , React.createElement('span', { style: { display: "block", fontSize: 10, color: textDim, marginTop: 3, fontFamily: "Georgia, serif", letterSpacing: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1121}}, "Redeem a token received by email"     )
            )
            , React.createElement('span', { style: { color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1123}}, tokenOpen ? "▲" : "▼")
          )

          , tokenOpen && (
            React.createElement('div', { style: { padding: "0 12px 13px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1127}}
              , React.createElement('div', { style: { display: "flex", gap: 8, alignItems: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1128}}
                , React.createElement('input', {
                  value: code,
                  onChange: e => { setCode(e.target.value); setError(""); },
                  placeholder: "Enter token" ,
                  onKeyDown: e => { if (e.key === "Enter") tryUnlock(); },
                  style: {
                    flex: 1, minWidth: 0, padding: "10px 14px", borderRadius: 12, fontSize: 12,
                    background: D ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                    border: `1px solid ${error ? "tomato" : border}`, color: text, fontFamily: "inherit", outline: "none",
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1129}}
                )
                , React.createElement('button', { onClick: tryUnlock,
                  style: {
                    padding: "10px 16px", borderRadius: 12, border: `1px solid ${border}`,
                    background: "transparent", color: text, fontSize: 12, cursor: "pointer", fontFamily: headFont, fontWeight: 600,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1140}}, "Redeem")
              )
              , error && React.createElement('div', { style: { fontSize: 11, color: "tomato", marginTop: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1146}}, error)
            )
          )
        )

        , React.createElement('button', { onClick: onClose,
          style: {
            padding: "8px 16px", borderRadius: 14, border: "none", background: "transparent",
            color: textDim, fontSize: 11, cursor: "pointer", fontFamily: "inherit", marginTop: 12,
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1151}}, "Return to the mortal world"

        )

        /* Lore glossary */
        , React.createElement('div', { style: { marginTop: 16 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1160}}
          , React.createElement('button', { onClick: () => setGlossaryOpen(o => !o),
            style: {
              background: "transparent", border: "none", color: textDim, fontSize: 10,
              cursor: "pointer", fontFamily: headFont, letterSpacing: "0.1em", textTransform: "uppercase",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1161}}
            , glossaryOpen ? "Close Lore Glossary ▲" : "Lore Glossary ▼"
          )
          , glossaryOpen && (
            React.createElement('div', { style: { marginTop: 10, textAlign: "left", fontSize: 11, color: textDim, lineHeight: 1.7, padding: "10px 14px", borderRadius: 12, border: `1px solid ${border}`, background: D ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1169}}
              , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1170}}, "Mortal Aperture" ), " — Where a mortal stores primeval essence. Free daily allowance."          , React.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1170}} )
              , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1171}}, "Primeval Essence" ), " — Energy consumed by AI chat and TTS narration."         , React.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1171}} )
              , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1172}}, "Gu Master" ), " — A cultivator who has begun to refine their aperture. Access to a starter pack."               , React.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1172}} )
              , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1173}}, "Gu Immortal" ), " — Ascended being with an immortal aperture. Full access to the lore."            , React.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1173}} )
              , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1174}}, "Venerable"), " — Rank 9 cultivator, peak of the Gu world. Unlimited everything as a supreme supporter."               , React.createElement('br', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1174}} )
              , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1175}}, "Treasure Yellow Heaven"  ), " — The legendary grotto-heaven marketplace where cultivators trade treasures for essence stones."
            )
          )
        )
      )
    )
  );
}

function ReaderSettingsModal({ open, onClose, D, S, settings, onUpdate, onReset }) {
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,255,255,0.22)" : S ? "rgba(120,80,20,0.55)" : "rgba(0,0,0,0.24)";
  const surface = D ? "#08080a" : S ? "#f2dfb6" : "#fffaf0";
  const pageBg = D ? "rgba(0,0,0,0.78)" : S ? "rgba(88,48,8,0.30)" : "rgba(236,232,222,0.72)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const bodyFont = "'IM Fell English', Georgia, serif";

  function Pill({ active, children, onClick }) {
    return React.createElement('button', { onClick: onClick, style: { padding: "9px 10px", borderRadius: 12, border: `1px solid ${active ? borderStrong : border}`, background: active ? (D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.07)") : "transparent", color: active ? text : textDim, cursor: "pointer", fontFamily: headFont, fontSize: 10, textTransform: "capitalize" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1197}}, children);
  }

  return (
    React.createElement('div', { style: { position: "fixed", inset: 0, zIndex: 10015, background: pageBg, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", overflowY: "auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1201}}
      , React.createElement('div', { style: { maxWidth: 760, margin: "0 auto", padding: "18px 16px 42px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1202}}
        , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1203}}
          , React.createElement('button', { onClick: onClose, style: { background: "transparent", border: "none", color: textDim, cursor: "pointer", fontFamily: headFont, fontSize: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1204}}, "← Back" )
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 13, letterSpacing: "0.16em", textTransform: "uppercase", color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1205}}, "Reader Settings" )
          , React.createElement('div', { style: { width: 42 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1206}} )
        )

        , React.createElement('div', { style: { borderRadius: 26, border: `1px solid ${border}`, background: surface, boxShadow: D ? "0 22px 70px rgba(0,0,0,0.60)" : "0 22px 70px rgba(0,0,0,0.13)", padding: "22px 20px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1209}}
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 22, fontWeight: 700, color: text, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1210}}, "Reading Comfort" )
          , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 13, color: textDim, lineHeight: 1.65, marginBottom: 18 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1211}}, "Tune the page until the text feels natural on your screen."          )

          , React.createElement('div', { style: { display: "grid", gap: 18 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1213}}
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1214}}
              , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1215}}, React.createElement('span', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", color: textDim, textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1215}}, "Text size" ), React.createElement('span', { style: { fontFamily: headFont, fontSize: 11, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1215}}, settings.fontSize, "px"))
              , React.createElement('input', { type: "range", min: "13", max: "22", step: "1", value: settings.fontSize, onChange: e => onUpdate("fontSize", Number(e.target.value)), style: { width: "100%" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1216}} )
            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1218}}
              , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1219}}, React.createElement('span', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", color: textDim, textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1219}}, "Line height" ), React.createElement('span', { style: { fontFamily: headFont, fontSize: 11, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1219}}, settings.lineHeight.toFixed(2)))
              , React.createElement('input', { type: "range", min: "1.55", max: "2.45", step: "0.05", value: settings.lineHeight, onChange: e => onUpdate("lineHeight", Number(e.target.value)), style: { width: "100%" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1220}} )
            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1222}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", color: textDim, textTransform: "uppercase", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1223}}, "Text width" )
              , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1224}}, ["narrow","comfort","wide"].map(w => React.createElement(Pill, { key: w, active: settings.textWidth===w, onClick: () => onUpdate("textWidth", w), __self: this, __source: {fileName: _jsxFileName, lineNumber: 1224}}, w)))
            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1226}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", color: textDim, textTransform: "uppercase", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1227}}, "Word spacing" )
              , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1228}}, ["compact","comfort","airy"].map(s => React.createElement(Pill, { key: s, active: settings.paragraphSpacing===s, onClick: () => onUpdate("paragraphSpacing", s), __self: this, __source: {fileName: _jsxFileName, lineNumber: 1228}}, s)))
            )
            , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1230}}
              , React.createElement('button', { onClick: () => onUpdate("justify", !settings.justify), style: { padding: "10px 14px", borderRadius: 12, border: `1px solid ${settings.justify ? borderStrong : border}`, background: settings.justify ? (D ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.07)") : "transparent", color: settings.justify ? text : textDim, cursor: "pointer", fontFamily: headFont, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1231}}, settings.justify ? "Justified On" : "Justified Off")
              , React.createElement('button', { onClick: onReset, style: { padding: "10px 14px", borderRadius: 12, border: `1px solid ${border}`, background: "transparent", color: textDim, cursor: "pointer", fontFamily: headFont, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1232}}, "Reset")
            )
          )
        )
      )
    )
  );
}

function AudioSettingsModal({ open, onClose, D, S, voice, speechRate, accentRegion, onAccentRegion, onVoice, onRate }) {
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,255,255,0.22)" : S ? "rgba(120,80,20,0.55)" : "rgba(0,0,0,0.24)";
  const surface = D ? "#08080a" : S ? "#f2dfb6" : "#fffaf0";
  const pageBg = D ? "rgba(0,0,0,0.78)" : S ? "rgba(88,48,8,0.30)" : "rgba(236,232,222,0.72)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const bodyFont = "'IM Fell English', Georgia, serif";
  const voices = [
    { key: "en-US-Studio-O", name: "Aurelia", gender: "♀", desc: "Clear · Poised",      accent: "🇺🇸", region: "american" },
    { key: "en-US-Studio-M", name: "Marcus",  gender: "♂", desc: "Warm · Storyteller", accent: "🇺🇸", region: "american" },
    { key: "en-GB-Studio-B", name: "Edmund",  gender: "♂", desc: "Noble · Measured",   accent: "🇬🇧", region: "british" },
    { key: "en-GB-Studio-C", name: "Rowena",  gender: "♀", desc: "Crisp · Classical",  accent: "🇬🇧", region: "british" },
  ];
  const filtered = voices.filter(v => v.region === accentRegion);

  return (
    React.createElement('div', { style: { position: "fixed", inset: 0, zIndex: 10015, background: pageBg, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", overflowY: "auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1261}}
      , React.createElement('div', { style: { maxWidth: 760, margin: "0 auto", padding: "18px 16px 42px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1262}}
        , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1263}}
          , React.createElement('button', { onClick: onClose, style: { background: "transparent", border: "none", color: textDim, cursor: "pointer", fontFamily: headFont, fontSize: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1264}}, "← Back" )
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 13, letterSpacing: "0.16em", textTransform: "uppercase", color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1265}}, "Audio Settings" )
          , React.createElement('div', { style: { width: 42 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1266}} )
        )
        , React.createElement('div', { style: { borderRadius: 26, border: `1px solid ${border}`, background: surface, boxShadow: D ? "0 22px 70px rgba(0,0,0,0.60)" : "0 22px 70px rgba(0,0,0,0.13)", padding: "22px 20px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1268}}
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 22, fontWeight: 700, color: text, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1269}}, "Narration")
          , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 13, color: textDim, lineHeight: 1.65, marginBottom: 18 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1270}}, "Choose the voice and pace used when reading chapters aloud."         )
          , React.createElement('div', { style: { display: "grid", gap: 16 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1271}}
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1272}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", color: textDim, textTransform: "uppercase", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1273}}, "Accent")
              , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1274}}, ["british","american"].map(r => React.createElement('button', { key: r, onClick: () => onAccentRegion(r), style: { padding: "10px 12px", borderRadius: 12, border: `1px solid ${accentRegion===r ? borderStrong : border}`, background: accentRegion===r ? (D ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.07)") : "transparent", color: accentRegion===r ? text : textDim, cursor: "pointer", fontFamily: headFont, fontSize: 11 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1274}}, r === "british" ? "🇬🇧 British" : "🇺🇸 American")))
            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1276}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", color: textDim, textTransform: "uppercase", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1277}}, "Voice")
              , React.createElement('div', { style: { display: "grid", gap: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1278}}, filtered.map(v => React.createElement('button', { key: v.key, onClick: () => onVoice(v.key), style: { padding: "11px 12px", borderRadius: 14, border: `1px solid ${voice===v.key ? borderStrong : border}`, background: voice===v.key ? (D ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.07)") : "transparent", color: voice===v.key ? text : textDim, cursor: "pointer", fontFamily: headFont, textAlign: "left" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1278}}, React.createElement('span', { style: { fontSize: 13 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1278}}, v.gender), " " , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1278}}, v.name), " " , React.createElement('span', { style: { opacity: 0.8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1278}}, v.accent), React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 12, marginTop: 3 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1278}}, v.desc))))
            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1280}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", color: textDim, textTransform: "uppercase", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1281}}, "Speed")
              , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1282}}, [0.5,0.75,1,1.5,2].map(rate => React.createElement('button', { key: rate, onClick: () => onRate(rate), style: { padding: "9px 6px", borderRadius: 12, border: `1px solid ${speechRate===rate ? borderStrong : border}`, background: speechRate===rate ? (D ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.07)") : "transparent", color: speechRate===rate ? text : textDim, cursor: "pointer", fontFamily: headFont, fontSize: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1282}}, rate, "x")))
            )
          )
        )
      )
    )
  );
}

function LegalTrustModal({ open, onClose, D, S }) {
  const [tab, setTab] = useState("privacy");
  useEffect(() => { if (open) setTab("privacy"); }, [open]);
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,255,255,0.20)" : S ? "rgba(120,80,20,0.55)" : "rgba(0,0,0,0.22)";
  const surface = D ? "#08080a" : S ? "#f2dfb6" : "#fffaf0";
  const pageBg = D ? "rgba(0,0,0,0.82)" : S ? "rgba(88,48,8,0.30)" : "rgba(236,232,222,0.72)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, Georgia, serif";
  const bodyFont = "'IM Fell English', Georgia, serif";

  const sections = {
    privacy: {
      title: "Privacy",
      intro: "The app keeps account data minimal and uses it to operate Login, purchases, reading progress, saved items, Codex, profile, and Hall features.",
      points: [
        "Email is used for Login, account recovery, realm access, and payment-code delivery.",
        "Reading progress, bookmarks, highlights, notes, Codex state, and profile preferences may sync when logged in.",
        "Payment providers process card, bank, and crypto details. The app stores only references needed to grant access.",
        "Venerable Listing is optional. No profile appears in Hall Of Venerables by force.",
        "Do not store private secrets in notes or annotations."
      ]
    },
    terms: {
      title: "Terms",
      intro: "Use The Legends Of Ren Zu respectfully. Access, narration, saved features, Codex, and Hall features depend on account state and service availability.",
      points: [
        "Do not abuse APIs, payment flows, Login, saved features, or Hall systems.",
        "Realm access is tied to the logged-in email account that redeems or purchases it.",
        "Narration and Ask Ren Zu depend on third-party AI/TTS providers and may be limited by availability.",
        "Features, limits, pricing, UI, or naming may change as the reader evolves.",
        "Abusive profile names or Hall misuse may be hidden or removed."
      ]
    },
    refunds: {
      title: "Refunds",
      intro: "Refund handling depends on token delivery, redemption state, payment provider rules, and whether access has already been granted.",
      points: [
        "If payment succeeds but the token is not delivered, use payment recovery or contact support with the transaction reference.",
        "If a token is redeemed and realm access is granted, the purchase is generally treated as used digital access.",
        "Duplicate accidental payments can be reviewed with transaction references.",
        "Crypto payments require a verifiable transaction hash and matching network/payment details.",
        "Refund decisions may depend on provider rules, chargeback state, fraud checks, and access usage."
      ]
    },
    contact: {
      title: "Contact",
      intro: "For payment issues, access problems, bug reports, or Hall listing concerns, contact support with clear details.",
      points: [
        "Email: omniarchportal@gmail.com",
        "Include account email, transaction reference, realm tier, device/browser, and screenshots where useful.",
        "For payment recovery, include Flutterwave reference or crypto transaction hash.",
        "For Hall listing changes, Login to the account first and use Venerable Listing.",
        "For community issues, use the linked channels in the app footer."
      ]
    }
  };
  const current = sections[tab] || sections.privacy;
  const tabs = [["privacy","Privacy"],["terms","Terms"],["refunds","Refunds"],["contact","Contact"]];

  return (
    React.createElement('div', { style: { position:"fixed", inset:0, zIndex:10016, background:pageBg, backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)", overflowY:"auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1355}}
      , React.createElement('div', { style: { maxWidth:720, margin:"0 auto", padding:"18px 16px 44px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1356}}
        , React.createElement('div', { style: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1357}}
          , React.createElement('button', { onClick: onClose, style: { background:"transparent", border:"none", color:textDim, cursor:"pointer", fontFamily:headFont, fontSize:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1358}}, "← Back" )
          , React.createElement('div', { style: { fontFamily:headFont, fontSize:13, letterSpacing:"0.16em", textTransform:"uppercase", color:text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1359}}, "Trust & Policies"  )
          , React.createElement('div', { style: { width:42 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1360}} )
        )
        , React.createElement('div', { style: { padding:"16px", borderRadius:20, border:`1px solid ${border}`, background:surface, marginBottom:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1362}}
          , React.createElement('div', { style: { fontFamily:headFont, fontSize:16, color:text, marginBottom:6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1363}}, current.title)
          , React.createElement('div', { style: { fontFamily:bodyFont, fontSize:13, lineHeight:1.65, color:textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1364}}, current.intro)
        )
        , React.createElement('div', { style: { display:"flex", gap:7, flexWrap:"wrap", justifyContent:"center", marginBottom:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1366}}
          , tabs.map(([id,label]) => {
            const active = tab === id;
            return React.createElement('button', { key: id, onClick: () => setTab(id), style: { padding:"7px 11px", borderRadius:999, border:`1px solid ${active ? borderStrong : border}`, background:active ? (D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.07)") : "transparent", color:active ? text : textDim, cursor:"pointer", fontFamily:headFont, fontSize:10, letterSpacing:"0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1369}}, label);
          })
        )
        , React.createElement('div', { style: { display:"grid", gap:10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1372}}
          , current.points.map((point, idx) => (
            React.createElement('div', { key: idx, style: { padding:"13px 14px", borderRadius:16, border:`1px solid ${border}`, background:surface }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1374}}
              , React.createElement('div', { style: { display:"grid", gridTemplateColumns:"24px 1fr", gap:10, alignItems:"start" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1375}}
                , React.createElement('div', { style: { width:22, height:22, borderRadius:"50%", border:`1px solid ${borderStrong}`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:headFont, fontSize:10, color:textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1376}}, idx + 1)
                , React.createElement('div', { style: { fontFamily:bodyFont, fontSize:12.7, color:text, lineHeight:1.6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1377}}, point)
              )
            )
          ))
        )
      )
    )
  );
}

function HelpFaqModal({ open, onClose, D, S }) {
  const [tab, setTab] = useState("start");
  useEffect(() => { if (open) setTab("start"); }, [open]);
  if (!open) return null;
  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,255,255,0.20)" : S ? "rgba(120,80,20,0.55)" : "rgba(0,0,0,0.22)";
  const surface = D ? "#08080a" : S ? "#f2dfb6" : "#fffaf0";
  const pageBg = D ? "rgba(0,0,0,0.82)" : S ? "rgba(88,48,8,0.30)" : "rgba(236,232,222,0.72)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, Georgia, serif";
  const bodyFont = "'IM Fell English', Georgia, serif";
  const sections = {
    start: { title: "Getting Started", points: ["Open Home to browse all Ren Zu entries.", "Use Search to find themes, Gu, or chapter titles.", "Open a chapter to read, listen, save passages, and ask Ren Zu.", "Login if you want purchases, Codex, saved items, avatar, and Hall features to follow your account."] },
    reader: { title: "Reading", points: ["Open any entry from Home to start at the top.", "Continue Reading resumes the last saved position.", "Reader Settings control text size, line spacing, and reading width across all chapters.", "Long-press a sentence to open passage actions."] },
    audio: { title: "Narration", points: ["Use Play to start narration for a chapter.", "Use Read From Here from the passage menu to start narration at a selected sentence.", "The active sentence highlights and scrolls into view while audio reads.", "Audio Settings control narrator, accent, and speed across the app."] },
    saved: { title: "Saved", points: ["Bookmarks save chapters or passages.", "Highlights mark important sentences.", "Notes attach private thoughts to a passage.", "Saved contains All, Bookmarks, Highlights, and Notes tabs.", "Saved features require Login so they sync across devices."] },
    codex: { title: "Codex", points: ["Gu are not duplicated. They are perceived as traces and refined when the realm is sufficient.", "Mortal, Immortal, and Venerable paths show Codex progression.", "A trace means the Gu has been encountered but has not submitted to the current realm.", "Full visible Legends Codex completion grants the Myriad aura."] },
    realms: { title: "Realms & Treasure", points: ["Treasure Yellow Heaven handles realm upgrades.", "Flutterwave and crypto payments generate or verify Realm Tokens.", "Realm Tokens are redeemed while logged in so the realm binds to the email account.", "Higher realms unlock more narration, Ask Ren Zu usage, Codex paths, avatar options, and Hall eligibility."] },
    profile: { title: "Profile & Avatars", points: ["Profile shows realm, progress, avatar, saved counts, and account state.", "Choose a default avatar in Account Details.", "Some avatars require Gu Master, Gu Immortal, or Venerable realm.", "Avatar choice syncs to the logged-in email account after saving."] },
    hall: { title: "Hall Of Venerables", points: ["Only Venerable profiles can enter the Hall.", "Venerable Listing is optional.", "The Hall displays avatar, realm frame, title, Codex progress, and Myriad status.", "The Omniarch account may appear as Founder · Supreme Venerable."] },
    ask: { title: "Ask Ren Zu", points: ["Ask Ren Zu answers from the current passage, nearby context, the app's Legends index, and curated canon notes.", "It can connect a passage to Fang Yuan or the main Reverend Insanity novel when asked.", "Ren Zu is not Fang Yuan; connections are thematic, strategic, or world-mechanic based.", "Ask Ren Zu consumes chat essence/credits according to realm."] },
    install: { title: "Install & Support", points: ["Use Install App from the nav menu to add the reader to the device.", "If PWA splash/icon changes do not appear, remove and reinstall the app because mobile browsers cache PWA assets.", "Trust & Policies contains Privacy, Terms, Refunds, and Contact.", "For payment issues, include account email and transaction reference."] }
  };
  const tabs = Object.entries(sections).map(([id, v]) => [id, v.title]);
  const current = sections[tab] || sections.start;
  return (
    React.createElement('div', { style: { position:"fixed", inset:0, zIndex:10016, background:pageBg, backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)", overflowY:"auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1414}}
      , React.createElement('div', { style: { maxWidth:780, margin:"0 auto", padding:"18px 16px 44px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1415}}
        , React.createElement('div', { style: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1416}}
          , React.createElement('button', { onClick: onClose, style: { background:"transparent", border:"none", color:textDim, cursor:"pointer", fontFamily:headFont, fontSize:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1417}}, "← Back" )
          , React.createElement('div', { style: { fontFamily:headFont, fontSize:13, letterSpacing:"0.16em", textTransform:"uppercase", color:text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1418}}, "Help / FAQ"  )
          , React.createElement('div', { style: { width:42 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1419}} )
        )
        , React.createElement('div', { style: { display:"flex", gap:7, flexWrap:"wrap", justifyContent:"center", marginBottom:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1421}}
          , tabs.map(([id,label]) => React.createElement('button', { key: id, onClick: () => setTab(id), style: { padding:"7px 11px", borderRadius:999, border:`1px solid ${tab===id ? borderStrong : border}`, background:tab===id ? (D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.07)") : "transparent", color:tab===id ? text : textDim, cursor:"pointer", fontFamily:headFont, fontSize:10, letterSpacing:"0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1422}}, label))
        )
        , React.createElement('div', { style: { padding:"16px", borderRadius:20, border:`1px solid ${border}`, background:surface, marginBottom:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1424}}
          , React.createElement('div', { style: { fontFamily:headFont, fontSize:16, color:text, marginBottom:6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1425}}, current.title)
          , React.createElement('div', { style: { fontFamily:bodyFont, fontSize:13, lineHeight:1.65, color:textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1426}}, "Quick guide for using this part of the app."        )
        )
        , React.createElement('div', { style: { display:"grid", gap:10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1428}}
          , current.points.map((point, idx) => React.createElement('div', { key: idx, style: { padding:"13px 14px", borderRadius:16, border:`1px solid ${border}`, background:surface }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1429}}, React.createElement('div', { style: { display:"grid", gridTemplateColumns:"24px 1fr", gap:10, alignItems:"start" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1429}}, React.createElement('div', { style: { width:22, height:22, borderRadius:"50%", border:`1px solid ${borderStrong}`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:headFont, fontSize:10, color:textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1429}}, idx+1), React.createElement('div', { style: { fontFamily:bodyFont, fontSize:12.7, color:text, lineHeight:1.6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1429}}, point))))
        )
      )
    )
  );
}

function SettingsHubModal({ open, onClose, D, S, onReader, onAudio, onHelp, onLegal }) {
  if (!open) return null;
  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const surface = D ? "#08080a" : S ? "#f2dfb6" : "#fffaf0";
  const pageBg = D ? "rgba(0,0,0,0.78)" : S ? "rgba(88,48,8,0.30)" : "rgba(236,232,222,0.72)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, Georgia, serif";
  return (
    React.createElement('div', { style: { position:"fixed", inset:0, zIndex:10014, background:pageBg, backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)", overflowY:"auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1445}}
      , React.createElement('div', { style: { maxWidth:560, margin:"0 auto", padding:"18px 16px 42px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1446}}
        , React.createElement('div', { style: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1447}}
          , React.createElement('button', { onClick: onClose, style: { background:"transparent", border:"none", color:textDim, cursor:"pointer", fontFamily:headFont, fontSize:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1448}}, "← Back" )
          , React.createElement('div', { style: { fontFamily:headFont, fontSize:13, letterSpacing:"0.16em", textTransform:"uppercase", color:text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1449}}, "Settings")
          , React.createElement('div', { style: { width:42 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1450}} )
        )
        , React.createElement('div', { style: { display:"grid", gap:10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1452}}
          , [{t:"Reader Settings", d:"Text size, spacing, width", a:onReader}, {t:"Audio Settings", d:"Voice, accent, speed", a:onAudio}, {t:"Help / FAQ", d:"Questions, archive help, reader guide", a:onHelp}, {t:"Trust & Policies", d:"Privacy, terms, refunds, contact", a:onLegal}].map(x => (
            React.createElement('button', { key: x.t, onClick: x.a, style: { padding:"16px", borderRadius:18, border:`1px solid ${border}`, background:surface, color:text, textAlign:"left", cursor:"pointer", fontFamily:headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1454}}
              , React.createElement('div', { style: { fontSize:13, fontWeight:700 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1455}}, x.t)
              , React.createElement('div', { style: { fontSize:12, color:textDim, marginTop:4, fontFamily:"'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1456}}, x.d)
            )
          ))
        )
      )
    )
  );
}

function SavedHubModal({ open, onClose, D, S, bookmarksCount, annotationsCount, onBookmarks, onAnnotations }) {
  if (!open) return null;
  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const surface = D ? "#08080a" : S ? "#f2dfb6" : "#fffaf0";
  const pageBg = D ? "rgba(0,0,0,0.78)" : S ? "rgba(88,48,8,0.30)" : "rgba(236,232,222,0.72)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, Georgia, serif";
  return (
    React.createElement('div', { style: { position:"fixed", inset:0, zIndex:10014, background:pageBg, backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)", overflowY:"auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1474}}
      , React.createElement('div', { style: { maxWidth:560, margin:"0 auto", padding:"18px 16px 42px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1475}}
        , React.createElement('div', { style: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1476}}
          , React.createElement('button', { onClick: onClose, style: { background:"transparent", border:"none", color:textDim, cursor:"pointer", fontFamily:headFont, fontSize:12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1477}}, "← Back" )
          , React.createElement('div', { style: { fontFamily:headFont, fontSize:13, letterSpacing:"0.16em", textTransform:"uppercase", color:text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1478}}, "Saved")
          , React.createElement('div', { style: { width:42 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1479}} )
        )
        , React.createElement('div', { style: { display:"grid", gap:10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1481}}
          , React.createElement('button', { onClick: onBookmarks, style: { padding:"16px", borderRadius:18, border:`1px solid ${border}`, background:surface, color:text, textAlign:"left", cursor:"pointer", fontFamily:headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1482}}
            , React.createElement('div', { style: { fontSize:13, fontWeight:700 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1483}}, "Bookmarks")
            , React.createElement('div', { style: { fontSize:12, color:textDim, marginTop:4, fontFamily:"'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1484}}, bookmarksCount, " saved chapters/passages"  )
          )
          , React.createElement('button', { onClick: onAnnotations, style: { padding:"16px", borderRadius:18, border:`1px solid ${border}`, background:surface, color:text, textAlign:"left", cursor:"pointer", fontFamily:headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1486}}
            , React.createElement('div', { style: { fontSize:13, fontWeight:700 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1487}}, "Highlights & Notes"  )
            , React.createElement('div', { style: { fontSize:12, color:textDim, marginTop:4, fontFamily:"'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1488}}, annotationsCount, " saved marks/notes"  )
          )
        )
      )
    )
  );
}

function NoteEditorModal({ open, data, D, S, saving, onClose, onSave, onDelete }) {
  const [draft, setDraft] = React.useState(_optionalChain([data, 'optionalAccess', _9 => _9.note]) || "");

  React.useEffect(() => {
    setDraft(_optionalChain([data, 'optionalAccess', _10 => _10.note]) || "");
  }, [_optionalChain([data, 'optionalAccess', _11 => _11.sentenceIdx]), _optionalChain([data, 'optionalAccess', _12 => _12.note]), open]);

  if (!open || !data) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,255,255,0.22)" : S ? "rgba(120,80,20,0.55)" : "rgba(0,0,0,0.24)";
  const surface = D ? "rgba(8,8,10,0.98)" : S ? "rgba(245,230,200,0.98)" : "rgba(255,255,255,0.99)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const bodyFont = "'IM Fell English', Georgia, serif";

  return (
    React.createElement('div', { style: {
      position: "fixed", inset: 0, zIndex: 10020,
      background: "rgba(0,0,0,0.68)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
      animation: "fadeUp 0.18s ease",
    }, onClick: onClose, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1514}}
      , React.createElement('div', { onClick: e => e.stopPropagation(), style: {
        width: "min(460px, calc(100vw - 24px))",
        maxHeight: "min(86dvh, 720px)",
        overflow: "auto",
        background: surface,
        border: `1px solid ${border}`,
        borderRadius: 26,
        boxShadow: "0 28px 90px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04)",
        padding: "22px 18px 18px",
        position: "relative",
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1520}}
        , React.createElement('button', { onClick: onClose, style: {
          position: "absolute", top: 12, right: 14, width: 32, height: 32, borderRadius: "50%",
          background: "transparent", border: "none", color: textDim, fontSize: 18, cursor: "pointer",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1531}}, "✕")

        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 18, fontWeight: 700, color: text, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1536}}
          , data.existing ? "Edit Note" : "Add Note"
        )
        , React.createElement('div', { style: { fontSize: 12.5, color: textDim, lineHeight: 1.55, marginBottom: 14, fontFamily: bodyFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1539}}, "Save a private note on this passage. Notes are synced to your account."

        )

        , React.createElement('div', { style: {
          padding: "12px 14px",
          borderRadius: 16,
          border: `1px solid ${border}`,
          background: D ? "rgba(255,255,255,0.035)" : S ? "rgba(139,94,26,0.06)" : "rgba(0,0,0,0.025)",
          color: textDim,
          fontFamily: bodyFont,
          fontSize: 12.5,
          lineHeight: 1.6,
          marginBottom: 12,
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1543}}, "“"
          , String(data.text || "").slice(0, 260), String(data.text || "").length > 260 ? "…" : "", "”"
        )

        , React.createElement('textarea', {
          value: draft,
          onChange: e => setDraft(e.target.value),
          placeholder: "Write your note…"  ,
          rows: 6,
          style: {
            width: "100%",
            boxSizing: "border-box",
            resize: "vertical",
            minHeight: 130,
            padding: "12px 14px",
            borderRadius: 16,
            border: `1px solid ${borderStrong}`,
            background: D ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.035)",
            color: text,
            outline: "none",
            fontFamily: bodyFont,
            fontSize: 14,
            lineHeight: 1.6,
            marginBottom: 12,
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1557}}
        )

        , React.createElement('div', { style: { display: "grid", gridTemplateColumns: data.existing ? "1fr 1fr" : "1fr", gap: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1580}}
          , data.existing && (
            React.createElement('button', { onClick: onDelete, disabled: saving, style: {
              padding: "11px 14px", borderRadius: 14,
              border: `1px solid ${border}`,
              background: "transparent",
              color: textDim,
              cursor: saving ? "default" : "pointer",
              fontFamily: headFont,
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              opacity: saving ? 0.7 : 1,
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1582}}, "Delete Note" )
          )
          , React.createElement('button', { onClick: () => onSave(draft), disabled: saving, style: {
            padding: "11px 14px", borderRadius: 14,
            border: `1px solid ${borderStrong}`,
            background: D ? "rgba(255,255,255,0.12)" : S ? "rgba(139,94,26,0.22)" : "rgba(0,0,0,0.10)",
            color: text,
            cursor: saving ? "default" : "pointer",
            fontFamily: headFont,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            opacity: saving ? 0.7 : 1,
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1595}}, saving ? "Saving…" : "Save Note")
        )
      )
    )
  );
}

function AnnotationsModal({ open, onClose, D, S, annotations, onOpenAnnotation, onDeleteAnnotation, mode = "all" }) {
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const surface = D ? "rgba(8,8,10,0.97)" : S ? "rgba(245,230,200,0.98)" : "rgba(255,255,255,0.99)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const allItems = Array.isArray(annotations) ? annotations : [];
  const items = mode === "highlights" 
    ? allItems.filter(item => item.type === "highlight") 
    : mode === "notes" 
      ? allItems.filter(item => item.type === "note") 
      : allItems;

  return (
    React.createElement('div', { style: {
      position: "fixed", inset: 0, zIndex: 10001,
      background: "rgba(0,0,0,0.72)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
      animation: "fadeUp 0.22s ease",
    }, onClick: onClose, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1630}}
      , React.createElement('div', { onClick: e => e.stopPropagation(), style: {
        width: "min(540px, calc(100vw - 24px))", maxHeight: "min(86dvh, 760px)", overflow: "auto",
        background: surface, border: `1px solid ${border}`, borderRadius: 26,
        boxShadow: "0 28px 90px rgba(0,0,0,0.50), 0 0 0 1px rgba(255,255,255,0.04)",
        padding: "22px 18px 18px", position: "relative",
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1636}}
        , React.createElement('button', { onClick: onClose, style: {
          position: "absolute", top: 12, right: 14, width: 32, height: 32, borderRadius: "50%",
          background: "transparent", border: "none", color: textDim, fontSize: 18, cursor: "pointer",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1642}}, "✕")

        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 20, fontWeight: 700, color: text, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1647}}
          , mode === "highlights" ? "Highlights" : mode === "notes" ? "Notes" : "Highlights & Notes"
        )
        , React.createElement('div', { style: { fontSize: 12.5, color: textDim, lineHeight: 1.55, marginBottom: 16, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1650}}
          , mode === "highlights" ? "Passages you highlighted while reading." : mode === "notes" ? "Your personal thoughts and notes on the text." : "Passages you highlighted or annotated."
        )

        , items.length === 0 ? (
          React.createElement('div', { style: { padding: "34px 14px", textAlign: "center", border: `1px solid ${border}`, borderRadius: 18, color: textDim, fontSize: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1655}}
            , mode === "highlights" ? "No highlights yet. Long-press a passage while reading." : mode === "notes" ? "No notes yet. Long-press a passage while reading." : "No highlights or notes yet. Long-press a passage while reading."
          )
        ) : (
          React.createElement('div', { style: { display: "grid", gap: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1659}}
            , items.map(item => (
              React.createElement('div', { key: item.id, style: { border: `1px solid ${border}`, borderRadius: 16, padding: 12, background: D ? "rgba(255,255,255,0.035)" : S ? "rgba(139,94,26,0.06)" : "rgba(0,0,0,0.025)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1661}}
                , React.createElement('button', { onClick: () => onOpenAnnotation(item), style: { width: "100%", textAlign: "left", background: "transparent", border: "none", color: text, cursor: "pointer", padding: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1662}}
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, color: textDim, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1663}}
                    , item.type === "note" ? "Note" : "Highlight", " · Part "   , item.chapterNum
                  )
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 13, color: text, lineHeight: 1.35, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1666}}
                    , item.chapterTitle
                  )
                  , React.createElement('div', { style: { fontSize: 12, color: textDim, lineHeight: 1.55, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1669}}, "“", String(item.text || "").slice(0, 170), String(item.text || "").length > 170 ? "…" : "", "”")
                  , item.note && React.createElement('div', { style: { marginTop: 8, padding: "8px 10px", borderRadius: 12, border: `1px solid ${border}`, color: text, fontSize: 12, lineHeight: 1.5, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1670}}, item.note)
                )
                , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1672}}
                  , React.createElement('div', { style: { fontSize: 10, color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1673}}, item.updatedAt ? new Date(item.updatedAt).toLocaleDateString() : "")
                  , React.createElement('button', { onClick: () => onDeleteAnnotation(item.id), style: { background: "transparent", border: `1px solid ${border}`, borderRadius: 10, padding: "6px 10px", color: textDim, fontSize: 10, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1674}}, "Remove")
                )
              )
            ))
          )
        )
      )
    )
  );
}

function BookmarksModal({ open, onClose, D, S, bookmarks, onOpenBookmark, onDeleteBookmark }) {
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const surface = D ? "rgba(8,8,10,0.97)" : S ? "rgba(245,230,200,0.98)" : "rgba(255,255,255,0.99)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";

  return (
    React.createElement('div', { style: {
      position: "fixed", inset: 0, zIndex: 10001,
      background: "rgba(0,0,0,0.72)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
      animation: "fadeUp 0.22s ease",
    }, onClick: onClose, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1695}}
      , React.createElement('div', { onClick: e => e.stopPropagation(), style: {
        width: "min(520px, calc(100vw - 24px))", maxHeight: "min(86dvh, 760px)", overflow: "auto",
        background: surface, border: `1px solid ${border}`, borderRadius: 26,
        boxShadow: "0 28px 90px rgba(0,0,0,0.50), 0 0 0 1px rgba(255,255,255,0.04)",
        padding: "22px 18px 18px", position: "relative",
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1701}}
        , React.createElement('button', { onClick: onClose, style: {
          position: "absolute", top: 12, right: 14, width: 32, height: 32, borderRadius: "50%",
          background: "transparent", border: "none", color: textDim, fontSize: 18, cursor: "pointer",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1707}}, "✕")

        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 20, fontWeight: 700, color: text, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1712}}, "Bookmarks"

        )
        , React.createElement('div', { style: { fontSize: 12.5, color: textDim, lineHeight: 1.55, marginBottom: 16, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1715}}, "Saved chapters and passages from your account."

        )

        , bookmarks.length === 0 ? (
          React.createElement('div', { style: { padding: "34px 14px", textAlign: "center", border: `1px solid ${border}`, borderRadius: 18, color: textDim, fontSize: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1720}}, "No bookmarks yet. Open a chapter and save a passage."

          )
        ) : (
          React.createElement('div', { style: { display: "grid", gap: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1724}}
            , bookmarks.map(b => (
              React.createElement('div', { key: b.id, style: { border: `1px solid ${border}`, borderRadius: 16, padding: 12, background: D ? "rgba(255,255,255,0.035)" : S ? "rgba(139,94,26,0.06)" : "rgba(0,0,0,0.025)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1726}}
                , React.createElement('button', { onClick: () => onOpenBookmark(b), style: { width: "100%", textAlign: "left", background: "transparent", border: "none", color: text, cursor: "pointer", padding: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1727}}
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, color: textDim, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1728}}
                    , b.type === "chapter" ? "Chapter" : "Passage", " · Part "   , b.chapterNum
                  )
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 13, color: text, lineHeight: 1.35, marginBottom: b.text ? 6 : 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1731}}
                    , b.chapterTitle
                  )
                  , b.text && React.createElement('div', { style: { fontSize: 12, color: textDim, lineHeight: 1.55, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1734}}, "“", b.text.slice(0, 180), b.text.length > 180 ? "…" : "", "”")
                )
                , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1736}}
                  , React.createElement('div', { style: { fontSize: 10, color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1737}}, b.createdAt ? new Date(b.createdAt).toLocaleDateString() : "")
                  , React.createElement('button', { onClick: () => onDeleteBookmark(b.id), style: { background: "transparent", border: `1px solid ${border}`, borderRadius: 10, padding: "6px 10px", color: textDim, fontSize: 10, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1738}}, "Remove")
                )
              )
            ))
          )
        )
      )
    )
  );
}

function PaymentRecoveryModal({ data, onClose, onRedeem, onRetry, D, S }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [_optionalChain([data, 'optionalAccess', _13 => _13.code]), _optionalChain([data, 'optionalAccess', _14 => _14.txRef]), _optionalChain([data, 'optionalAccess', _15 => _15.visible])]);

  if (!data || !data.visible) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const surface = D ? "rgba(8,8,10,0.97)" : S ? "rgba(245,230,200,0.98)" : "rgba(255,255,255,0.99)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const failed = data.status && data.status !== "successful";
  const isPreview = !!data.preview;

  function copyCode() {
    if (!data.code) return;
    _optionalChain([navigator, 'access', _16 => _16.clipboard, 'optionalAccess', _17 => _17.writeText, 'call', _18 => _18(data.code), 'access', _19 => _19.then, 'call', _20 => _20(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }), 'access', _21 => _21.catch, 'call', _22 => _22(() => {})]);
  }

  return (
    React.createElement('div', { style: {
      position: "fixed", inset: 0, zIndex: 10001,
      background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
      animation: "fadeUp 0.22s ease",
    }, onClick: onClose, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1775}}
      , React.createElement('div', { onClick: e => e.stopPropagation(), style: {
        width: "min(430px, calc(100vw - 24px))", maxHeight: "min(86dvh, 760px)", overflow: "auto",
        background: surface, border: `1px solid ${border}`, borderRadius: 26,
        boxShadow: "0 28px 90px rgba(0,0,0,0.50), 0 0 0 1px rgba(255,255,255,0.04)",
        padding: "22px 18px 18px", textAlign: "center", position: "relative",
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1781}}
        , React.createElement('button', { onClick: onClose, style: {
          position: "absolute", top: 12, right: 14, width: 32, height: 32, borderRadius: "50%",
          background: "transparent", border: "none", color: textDim, fontSize: 18, cursor: "pointer",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1787}}, "✕")

        , React.createElement('div', { style: { fontSize: 40, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1792}}, failed ? "⚠️" : data.code ? "🎁" : "⏳")
        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 20, fontWeight: 700, color: text, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1793}}
          , failed ? "Offering incomplete" : data.code ? "Your Realm Token is ready" : "Confirming your payment"
        )

        , React.createElement('div', { style: { fontSize: 13, color: textDim, lineHeight: 1.6, marginBottom: 16, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1797}}
          , isPreview
            ? "This is a local debug preview of the fallback recovery flow. It does not depend on a real payment or webhook."
            : failed
              ? "Flutterwave returned you without a successful payment. If you were charged, contact support with the transaction reference below."
              : data.code
                ? "If the email delays or never arrives, you can claim your realm here or copy the token for later."
                : "Your payment redirect worked. Waiting for Flutterwave to confirm and issue your Realm Token. This can take a few seconds."
        )

        , data.txRef && (
          React.createElement('div', { style: {
            fontSize: 10, color: textDim, marginBottom: 14, lineHeight: 1.6,
            padding: "10px 12px", borderRadius: 12, border: `1px solid ${border}`,
            background: D ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
            overflowWrap: "anywhere"
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1808}}
            , React.createElement('strong', { style: { color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1814}}, "Transaction Ref:" ), " " , data.txRef
          )
        )

        , !failed && data.loading && (
          React.createElement('div', { style: { fontSize: 12, color: textDim, marginBottom: 16 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1819}}, "Waiting for Flutterwave confirmation…"

          )
        )

        , !failed && data.code && (
          React.createElement(React.Fragment, null
            , React.createElement('div', { style: {
              marginBottom: 14, padding: "16px 14px", borderRadius: 16,
              border: `1px solid ${border}`,
              background: D ? "rgba(255,255,255,0.04)" : S ? "rgba(139,94,26,0.08)" : "rgba(0,0,0,0.03)"
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1826}}
              , React.createElement('div', { style: { fontSize: 10, color: textDim, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 6, fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1831}}
                , data.tier ? `${data.tier.replaceAll("_", " ")} Realm Token` : "Realm Token"
              )
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 18, color: text, letterSpacing: "0.08em", overflowWrap: "anywhere" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1834}}
                , data.code
              )
            )

            , React.createElement('div', { style: { display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1839}}
              , !isPreview && (
                React.createElement('button', { onClick: onRedeem,
                  disabled: data.redeeming,
                  style: {
                    padding: "10px 16px", borderRadius: 12, border: `1px solid ${border}`,
                    background: D ? "rgba(255,255,255,0.13)" : S ? "#c79a3b" : "#1a1a1a",
                    color: D ? "#fff" : S ? "#1f0f02" : "#fff", fontSize: 12, cursor: "pointer", fontFamily: headFont, fontWeight: 600,
                    opacity: data.redeeming ? 0.7 : 1,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1841}}
                  , data.redeeming ? "Claiming…" : "Claim Realm"
                )
              )
              , React.createElement('button', { onClick: copyCode,
                style: {
                  padding: "10px 16px", borderRadius: 12, border: `1px solid ${border}`,
                  background: "transparent", color: text, fontSize: 12, cursor: "pointer", fontFamily: headFont, fontWeight: 600,
                }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1852}}
                , copied ? "Copied" : "Copy token"
              )
            )
          )
        )

        , !failed && !data.loading && !data.code && (
          React.createElement('div', { style: { display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1864}}
            , React.createElement('button', { onClick: onRetry,
              style: {
                padding: "10px 16px", borderRadius: 12, border: `1px solid ${border}`,
                background: "transparent", color: text, fontSize: 12, cursor: "pointer", fontFamily: headFont, fontWeight: 600,
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1865}}, "Check again"

            )
          )
        )

        , data.error && React.createElement('div', { style: { fontSize: 11, color: "tomato", marginTop: 10, lineHeight: 1.6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1875}}, data.error)
      )
    )
  );
}

// ─── Profile Modal — realm, username, essence balance ─────────────────────────
function ProfileModal({ open, onClose, D, S, deviceId, username, email, tier, tierName, tierIcon, essenceStatus, onSave, accountMode, onBindAccount, onSignOut, readingProgress, onContinueReading, onResetReadingProgress, totalEntries, codexCount, totalGu, onOpenCodex, onOpenHall, bookmarks, onOpenBookmarks, annotations, onOpenHighlights, onOpenNotes }) {
  const [editName, setEditName] = useState(username || "");
  const [editEmail, setEditEmail] = useState(email || "");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [saveErr, setSaveErr] = useState("");
  const [manageOpen, setManageOpen] = useState(false);
  const [avatarChoice, setAvatarChoice] = useState(() => {
    try { return localStorage.getItem("renzu_avatar_choice") || ""; } catch (_) { return ""; }
  });

  useEffect(() => {
    setEditName(username || "");
    setEditEmail(email || "");
    setSaveMsg("");
    setSaveErr("");
    setSaving(false);
    setManageOpen(false);
  }, [open, username, email]);

  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,255,255,0.20)" : S ? "rgba(120,80,20,0.55)" : "rgba(0,0,0,0.22)";
  const surface = D ? "rgba(8,8,10,0.92)" : S ? "rgba(245,230,200,0.92)" : "rgba(255,255,255,0.92)";
  const pageBg = D ? "#050507" : S ? "linear-gradient(170deg, #e2c985 0%, #d0ae62 50%, #e1c57f 100%)" : "#f6f2ea";
  const cardBg = D ? "rgba(255,255,255,0.04)" : S ? "rgba(139,94,26,0.08)" : "rgba(0,0,0,0.03)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const isEmailBound = accountMode === "email";
  const displayName = (editName || username || "Unnamed Cultivator").trim() || "Unnamed Cultivator";
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => _optionalChain([part, 'access', _23 => _23[0], 'optionalAccess', _24 => _24.toUpperCase, 'call', _25 => _25()]) || "")
    .join("") || (tierIcon || "✦");
  const readCount = Array.isArray(_optionalChain([readingProgress, 'optionalAccess', _26 => _26.chaptersRead])) ? readingProgress.chaptersRead.length : 0;
  const journeyPct = totalEntries > 0 ? Math.round((readCount / totalEntries) * 100) : 0;
  const codexPct = totalGu > 0 ? Math.round((codexCount / totalGu) * 100) : 0;
  const codexComplete = totalGu > 0 && codexCount >= totalGu;
  const avatarCfg = (() => {
    if (tier === "venerable") return {
      label: "Venerable Sigil",
      accent: "#ffd36a",
      accent2: "#fff4bf",
      ink: "#2a1602",
      frame: "linear-gradient(135deg, #fff4bf, #ffd36a 38%, #8b5a12 70%, #fff0a6)",
      core: D ? "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.20), rgba(255,211,106,0.16) 40%, rgba(0,0,0,0.38))" : "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.62), rgba(255,211,106,0.22) 46%, rgba(80,45,8,0.08))",
      mark: "尊",
      pattern: "天 地 命 炼",
      glow: codexComplete ? "0 0 34px rgba(255,211,106,0.72), 0 0 76px rgba(255,211,106,0.34)" : "0 0 28px rgba(255,211,106,0.30)",
    };
    if (tier === "gu_immortal") return {
      label: "Immortal Aperture Sigil",
      accent: "#62e8ff",
      accent2: "#d8fbff",
      ink: "#05161c",
      frame: "linear-gradient(135deg, #d8fbff, #62e8ff 42%, #246b95 72%, #e9fdff)",
      core: D ? "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.16), rgba(98,232,255,0.14) 42%, rgba(0,0,0,0.40))" : "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.66), rgba(98,232,255,0.20) 46%, rgba(20,90,120,0.08))",
      mark: "仙",
      pattern: "道 痕 宇 宙",
      glow: codexComplete ? "0 0 30px rgba(98,232,255,0.68), 0 0 68px rgba(98,232,255,0.32)" : "0 0 26px rgba(98,232,255,0.26)",
    };
    if (tier === "gu_master") return {
      label: "Gu Master Aperture Sigil",
      accent: "#d8a34d",
      accent2: "#ffe0a0",
      ink: "#241303",
      frame: "linear-gradient(135deg, #ffe0a0, #d8a34d 44%, #7c4210 76%, #f6c86d)",
      core: D ? "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.13), rgba(216,163,77,0.13) 42%, rgba(0,0,0,0.36))" : "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.58), rgba(216,163,77,0.18) 46%, rgba(90,45,8,0.07))",
      mark: "蛊",
      pattern: "木 水 火 土",
      glow: codexComplete ? "0 0 28px rgba(216,163,77,0.62), 0 0 62px rgba(216,163,77,0.28)" : "0 0 24px rgba(216,163,77,0.22)",
    };
    return {
      label: "Mortal Sigil",
      accent: D ? "#b9b1a3" : "#8a7258",
      accent2: D ? "#eee7da" : "#bfa989",
      ink: D ? "#0d0c09" : "#3a2b1d",
      frame: D ? "linear-gradient(135deg, #d8d0c1, #8c8376 55%, #45413c)" : "linear-gradient(135deg, #d2c0a2, #8a7258 58%, #594632)",
      core: D ? "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.12), rgba(255,255,255,0.035))" : "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.58), rgba(0,0,0,0.025))",
      mark: "凡",
      pattern: "凡 尘 心 路",
      glow: codexComplete ? "0 0 24px rgba(220,210,190,0.48)" : (D ? "0 0 20px rgba(255,255,255,0.06)" : "0 0 20px rgba(0,0,0,0.05)"),
    };
  })();
  const lastOpenedText = _optionalChain([readingProgress, 'optionalAccess', _27 => _27.lastOpenedAt])
    ? (() => {
        try {
          return new Date(readingProgress.lastOpenedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
        } catch (_) {
          return "";
        }
      })()
    : "";

  async function handleSave() {
    setSaving(true);
    setSaveErr("");
    setSaveMsg("");
    try {
      await onSave({ username: editName, email: editEmail, avatarChoice });
      setSaveMsg(isEmailBound ? "Profile updated." : "Profile saved on this device.");
      setManageOpen(false);
    } catch (err) {
      setSaveErr(_optionalChain([err, 'optionalAccess', _28 => _28.message]) || "Could not save your identity.");
    } finally {
      setSaving(false);
    }
  }

  function copyDeviceId() {
    if (!deviceId) return;
    _optionalChain([navigator, 'access', _29 => _29.clipboard, 'optionalAccess', _30 => _30.writeText, 'call', _31 => _31(deviceId), 'access', _32 => _32.then, 'call', _33 => _33(() => {
      setSaveMsg("Device ID copied.");
      setSaveErr("");
      setTimeout(() => setSaveMsg(""), 1600);
    }), 'access', _34 => _34.catch, 'call', _35 => _35(() => {})]);
  }

  function StatPill({ children }) {
    return (
      React.createElement('span', { style: {
        padding: "4px 10px", borderRadius: 999, border: `1px solid ${border}`,
        fontSize: 9, color: textDim, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: headFont,
        background: cardBg
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2006}}, children)
    );
  }

  function hashAvatarSeed(value) {
    let h = 2166136261;
    const str = String(value || "");
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  const avatarSeed = hashAvatarSeed(`${displayName}|${email || ""}|${deviceId || ""}|${tier}`);
  const avatarTurn = avatarSeed % 360;
  const avatarTilt = ((avatarSeed >> 5) % 24) - 12;
  const avatarNodeCount = tier === "venerable" ? 10 : tier === "gu_immortal" ? 8 : tier === "gu_master" ? 6 : 4;
  const avatarSealMarks = tier === "venerable"
    ? ["天", "命", "道", "尊"]
    : tier === "gu_immortal"
      ? ["道", "痕", "仙", "宙"]
      : tier === "gu_master"
        ? ["蛊", "炼", "窍", "元"]
        : ["心", "路", "尘", "凡"];
  const avatarSealMark = avatarSealMarks[avatarSeed % avatarSealMarks.length];
  const defaultAvatars = [
    { id: "avatar_01", label: "Lotus", src: "/assets/avatars/avatar-01.webp", requiredTier: "mortal" },
    { id: "avatar_04", label: "Scroll", src: "/assets/avatars/avatar-04.webp", requiredTier: "mortal" },
    { id: "avatar_07", label: "Lantern", src: "/assets/avatars/avatar-07.webp", requiredTier: "mortal" },
    { id: "avatar_10", label: "Festival", src: "/assets/avatars/avatar-10.webp", requiredTier: "mortal" },
    { id: "avatar_13", label: "Sleeper", src: "/assets/avatars/avatar-13.webp", requiredTier: "mortal" },
    { id: "avatar_02", label: "Schemer", src: "/assets/avatars/avatar-02.webp", requiredTier: "gu_master" },
    { id: "avatar_03", label: "Ink Robe", src: "/assets/avatars/avatar-03.webp", requiredTier: "gu_master" },
    { id: "avatar_12", label: "Flower Jade", src: "/assets/avatars/avatar-12.webp", requiredTier: "gu_master" },
    { id: "avatar_16", label: "Wanderer", src: "/assets/avatars/avatar-16.webp", requiredTier: "gu_master" },
    { id: "avatar_05", label: "Twin Jade", src: "/assets/avatars/avatar-05.webp", requiredTier: "gu_immortal" },
    { id: "avatar_11", label: "Dragon Smile", src: "/assets/avatars/avatar-11.webp", requiredTier: "gu_immortal" },
    { id: "avatar_14", label: "Turquoise", src: "/assets/avatars/avatar-14.webp", requiredTier: "gu_immortal" },
    { id: "avatar_17", label: "Moon Veil", src: "/assets/avatars/avatar-17.webp", requiredTier: "gu_immortal" },
    { id: "avatar_08", label: "The Legend", src: "/assets/avatars/avatar-08.webp", requiredTier: "venerable" },
    { id: "avatar_09", label: "Rain Spear", src: "/assets/avatars/avatar-09.webp", requiredTier: "venerable" },
    { id: "avatar_15", label: "Wolf Crown", src: "/assets/avatars/avatar-15.webp", requiredTier: "venerable" },
    { id: "avatar_06", label: "Fox Joy", src: "/assets/avatars/avatar-06.webp", requiredTier: "venerable" },
  ];
  function avatarTierRank(value) {
    if (value === "venerable") return 4;
    if (value === "gu_immortal") return 3;
    if (value === "gu_master") return 2;
    return 1;
  }
  function avatarTierLabel(value) {
    if (value === "venerable") return "Venerable";
    if (value === "gu_immortal") return "Gu Immortal";
    if (value === "gu_master") return "Gu Master";
    return "Free";
  }
  function tierColorForAvatar(value) {
    if (value === "venerable") return "#ffd36a";
    if (value === "gu_immortal") return "#62e8ff";
    if (value === "gu_master") return "#d8a34d";
    return "#9b8f7c";
  }
  function avatarUnlocked(a) {
    return avatarTierRank(tier) >= avatarTierRank(_optionalChain([a, 'optionalAccess', _36 => _36.requiredTier]) || "mortal");
  }
  const unlockedAvatars = defaultAvatars.filter(avatarUnlocked);
  const seededAvatar = unlockedAvatars[avatarSeed % Math.max(1, unlockedAvatars.length)] || defaultAvatars[0];
  const requestedAvatar = defaultAvatars.find(a => a.id === avatarChoice);
  const activeAvatar = requestedAvatar && avatarUnlocked(requestedAvatar) ? requestedAvatar : seededAvatar;
  const activeAvatarId = activeAvatar.id;

  async function chooseAvatar(id) {
    const picked = defaultAvatars.find(a => a.id === id);
    if (!picked) return;
    if (!avatarUnlocked(picked)) {
      setSaveErr(`Requires ${avatarTierLabel(picked.requiredTier)} realm.`);
      setSaveMsg("");
      setTimeout(() => setSaveErr(""), 1800);
      return;
    }

    setAvatarChoice(id);
    try { localStorage.setItem("renzu_avatar_choice", id); } catch (_) {}
    setSaveErr("");
    setSaveMsg(isEmailBound ? "Saving avatar…" : "Avatar updated on this device.");

    if (isEmailBound) {
      try {
        await onSave({ username: editName, email: editEmail, avatarChoice: id });
        setSaveMsg("Avatar synced to account.");
      } catch (err) {
        setSaveErr(_optionalChain([err, 'optionalAccess', _37 => _37.message]) || "Could not sync avatar.");
        setSaveMsg("");
      }
    }

    setTimeout(() => setSaveMsg(""), 1800);
  }

  function renderAvatarImage(preset, size = 68) {
    if (!preset) return null;
    return (
      React.createElement('span', {
        'aria-hidden': "true",
        style: {
          width: size,
          height: size,
          borderRadius: "50%",
          overflow: "hidden",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          background: `radial-gradient(circle at 35% 24%, rgba(255,255,255,0.30), transparent 24%), radial-gradient(circle, ${avatarCfg.accent}18, rgba(0,0,0,0.10) 72%)`,
          boxShadow: `inset 0 0 12px rgba(255,255,255,0.05), 0 0 10px ${avatarCfg.accent}38`,
          filter: `drop-shadow(0 0 9px ${avatarCfg.accent}45)`,
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2113}}

        , React.createElement('img', {
          src: preset.src,
          alt: "",
          loading: "lazy",
          style: {
            width: "112%",
            height: "112%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
            transform: size > 50 ? "translateY(2px) scale(1.06)" : "scale(1.04)",
            pointerEvents: "none",
            userSelect: "none",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2128}}
        )
      )
    );
  }

  return (
    React.createElement('div', { style: { position: "fixed", inset: 0, zIndex: 10001, background: pageBg, color: text, overflowY: "auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2148}}
      , React.createElement('style', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2149}}, `
        @keyframes rzAvatarRotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes rzAvatarCounter { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        @keyframes rzAvatarPulse { 0%,100% { opacity: .62; filter: blur(0); } 50% { opacity: 1; filter: blur(.4px); } }
        @keyframes rzAvatarRainbow { from { transform: rotate(0deg); filter: hue-rotate(0deg); } to { transform: rotate(360deg); filter: hue-rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) { .rz-avatar-spin, .rz-avatar-counter, .rz-avatar-pulse, .rz-avatar-rainbow { animation: none !important; } }
      `)
      , React.createElement('div', { style: {
        position: "sticky", top: 0, zIndex: 2,
        background: surface, backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
        borderBottom: `1px solid ${border}`
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2156}}
        , React.createElement('div', { style: { maxWidth: 860, margin: "0 auto", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2161}}
          , React.createElement('button', { onClick: onClose, style: { background: "transparent", border: "none", color: textDim, cursor: "pointer", fontFamily: headFont, fontSize: 12, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2162}}, "← Back" )
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 14, letterSpacing: "0.12em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2163}}, "Profile")
          , React.createElement('div', { style: { width: 48 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2164}} )
        )
      )

      , React.createElement('div', { style: { maxWidth: 860, margin: "0 auto", padding: "22px 18px 40px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2168}}
        , React.createElement('div', { style: { textAlign: "center", marginBottom: 18 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2169}}
          , React.createElement('div', {
            title: codexComplete ? `${avatarCfg.label} · Myriad Gu refined` : avatarCfg.label,
            style: {
              width: 150, height: 150, margin: "0 auto 14px", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative",
              isolation: "isolate",
              filter: `drop-shadow(0 18px 24px rgba(0,0,0,0.28))`,
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2170}}
            , React.createElement('div', { style: {
              position: "absolute", inset: 22, borderRadius: "50%",
              background: avatarCfg.core,
              border: `1px solid ${avatarCfg.accent}55`,
              boxShadow: `inset 0 0 24px rgba(255,255,255,0.07), 0 0 18px ${avatarCfg.accent}33`,
              overflow: "hidden",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2179}}
              , React.createElement('div', { style: {
                position: "absolute", inset: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: headFont, fontSize: 8,
                letterSpacing: "0.42em", lineHeight: 2.2,
                color: avatarCfg.accent,
                opacity: tier === "mortal" ? 0.10 : 0.20,
                transform: "rotate(-18deg)",
                whiteSpace: "pre-wrap",
                textAlign: "center",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2186}}, avatarCfg.pattern)
            )

            , React.createElement('img', {
              src: tier === "venerable" ? "/assets/avatar-frame-venerable.webp" : tier === "gu_immortal" ? "/assets/avatar-frame-guimmortal.webp" : tier === "gu_master" ? "/assets/avatar-frame-gumaster.webp" : "/assets/avatar-frame-mortal.webp",
              alt: "",
              'aria-hidden': "true",
              style: {
                position: "absolute",
                inset: tier === "gu_immortal" ? -10 : tier === "venerable" ? -8 : 2,
                width: tier === "gu_immortal" ? "calc(100% + 20px)" : tier === "venerable" ? "calc(100% + 16px)" : "calc(100% - 4px)",
                height: tier === "gu_immortal" ? "calc(100% + 20px)" : tier === "venerable" ? "calc(100% + 16px)" : "calc(100% - 4px)",
                objectFit: "contain",
                objectPosition: "center",
                opacity: tier === "mortal" ? 0.68 : tier === "gu_master" ? 0.86 : 0.96,
                filter: "none",
                pointerEvents: "none",
                zIndex: 1,
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2199}}
            )

            , codexComplete && (
              React.createElement('img', {
                src: "/assets/avatar-frame-myriad.webp",
                alt: "",
                'aria-hidden': "true",
                style: {
                  position: "absolute",
                  inset: -24,
                  width: "calc(100% + 48px)",
                  height: "calc(100% + 48px)",
                  objectFit: "contain",
                  objectPosition: "center",
                  opacity: 0.98,
                  filter: "saturate(1.24) brightness(1.12)",
                  pointerEvents: "none",
                  zIndex: 2,
                }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2218}}
              )
            )

            , React.createElement('div', { style: {
              position: "relative", zIndex: 3,
              width: 76, height: 76, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              border: `1px solid ${avatarCfg.accent}90`,
              background: codexComplete
                ? "conic-gradient(from 160deg, rgba(255,65,160,0.22), rgba(92,226,255,0.18), rgba(255,231,92,0.22), rgba(98,255,150,0.18), rgba(255,65,160,0.22))"
                : D ? "rgba(0,0,0,0.42)" : "rgba(255,255,255,0.24)",
              boxShadow: `inset 0 0 22px rgba(255,255,255,0.08), inset 0 0 28px ${avatarCfg.accent}1f, 0 0 18px ${avatarCfg.accent}42`,
              backdropFilter: "blur(2px)", WebkitBackdropFilter: "blur(2px)",
              overflow: "hidden",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2237}}
              , React.createElement('div', { style: { position: "absolute", inset: 0, opacity: 0.34, transform: `rotate(${avatarTurn}deg)` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2249}}
                , React.createElement('svg', { viewBox: "0 0 100 100"   , 'aria-hidden': "true", style: { width: "100%", height: "100%" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2250}}
                  , React.createElement('circle', { cx: "50", cy: "50", r: "42", fill: "none", stroke: avatarCfg.accent, strokeWidth: "1.1", opacity: "0.55", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2251}} )
                  , React.createElement('circle', { cx: "50", cy: "50", r: "31", fill: "none", stroke: avatarCfg.accent2, strokeWidth: "0.7", opacity: "0.38", strokeDasharray: "4 5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2252}} )
                )
              )
              , React.createElement('div', { style: { position: "relative", zIndex: 1, transform: "translateY(2px)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2255}}
                , renderAvatarImage(activeAvatar, 70)
              )
            )

            , React.createElement('div', { style: {
              position: "absolute", right: 8, bottom: 8, zIndex: 4,
              width: 34, height: 34, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: avatarCfg.frame,
              border: `1px solid ${avatarCfg.accent2}`,
              boxShadow: `0 0 16px ${avatarCfg.accent}66`,
              color: avatarCfg.ink,
              fontFamily: headFont,
              fontSize: 17,
              fontWeight: 800,
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2260}}, avatarCfg.mark)
          )
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 20, fontWeight: 700, marginBottom: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2273}}, displayName)
          , React.createElement('div', { style: { fontSize: 11, color: textDim, marginBottom: 10, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2274}}, tierName)
          , React.createElement('div', { style: { display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2275}}
            , React.createElement(StatPill, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2276}}, isEmailBound ? "Logged In" : "Guest")
            , React.createElement(StatPill, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2277}}, readCount, "/", totalEntries, " opened" )
            , React.createElement(StatPill, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2278}}, codexCount, "/", totalGu, " codex" )
          )
        )

        , React.createElement('div', { style: { display: "grid", gap: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2282}}
          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2283}}
            , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2284}}, "Account State" )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.7, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2285}}
              , isEmailBound
                ? `Logged in as ${email || "your email account"}. Your realm, credits, codex, and collection can follow you across devices.`
                : "You are using this app as a guest on this device. Login with email so purchases and progress can follow your account."
            )
            , React.createElement('div', { style: { fontSize: 10, color: textDim, marginTop: 8, lineHeight: 1.55 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2290}}, essenceStatus())
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2293}}
            , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2294}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2295}}, "Reading Journey" )
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2296}}, journeyPct, "% mapped" )
            )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.7, fontFamily: "'IM Fell English', Georgia, serif", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2298}}
              , _optionalChain([readingProgress, 'optionalAccess', _38 => _38.lastChapterTitle])
                ? `Last path touched: Part ${readingProgress.lastChapterNum} — ${readingProgress.lastChapterTitle}${_optionalChain([readingProgress, 'optionalAccess', _39 => _39.positions, 'optionalAccess', _40 => _40[readingProgress.lastChapterNum], 'optionalAccess', _41 => _41.scrollPercent]) ? ` · ${readingProgress.positions[readingProgress.lastChapterNum].scrollPercent}%` : ""}.`
                : "You have not opened any entry yet. Begin anywhere and the path will start remembering you."
            )
            , lastOpenedText && React.createElement('div', { style: { fontSize: 10, color: textDim, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2303}}, "Last opened: "  , lastOpenedText)
            , React.createElement('div', { style: { height: 8, borderRadius: 999, overflow: "hidden", background: D ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)", marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2304}}
              , React.createElement('div', { style: { width: `${journeyPct}%`, height: "100%", background: S ? "linear-gradient(90deg, rgba(139,94,26,0.92), rgba(199,154,59,0.88))" : D ? "linear-gradient(90deg, rgba(255,255,255,0.78), rgba(180,180,180,0.9))" : "linear-gradient(90deg, rgba(0,0,0,0.22), rgba(0,0,0,0.38))" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2305}} )
            )
            , React.createElement('div', { style: { display: "flex", gap: 8, flexWrap: "wrap" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2307}}
              , React.createElement('button', { onClick: onContinueReading, disabled: !_optionalChain([readingProgress, 'optionalAccess', _42 => _42.lastChapterNum]), style: { flex: 1, minWidth: 150, padding: "10px 12px", borderRadius: 12, background: D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.16)" : "rgba(0,0,0,0.06)", border: `1px solid ${border}`, color: text, fontFamily: headFont, fontSize: 11, cursor: _optionalChain([readingProgress, 'optionalAccess', _43 => _43.lastChapterNum]) ? "pointer" : "default", opacity: _optionalChain([readingProgress, 'optionalAccess', _44 => _44.lastChapterNum]) ? 1 : 0.55 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2308}}, "Continue Reading" )
              , React.createElement('button', { onClick: onResetReadingProgress, disabled: !readCount, style: { flex: 1, minWidth: 130, padding: "10px 12px", borderRadius: 12, background: "transparent", border: `1px solid ${border}`, color: textDim, fontFamily: headFont, fontSize: 11, cursor: readCount ? "pointer" : "default", opacity: readCount ? 1 : 0.55 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2309}}, "Reset Progress" )
            )
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2313}}
            , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2314}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2315}}, "Codex Summary" )
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2316}}, codexPct, "% mapped" )
            )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.7, fontFamily: "'IM Fell English', Georgia, serif", marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2318}}
              , codexCount > 0 ? `You have refined ${codexCount} of ${totalGu} Legends Gu. Open the Codex to inspect the full gallery.` : "No Gu discovered yet. Keep reading and refining to wake the codex."
            )
            , React.createElement('button', { onClick: onOpenCodex, style: { width: "100%", padding: "10px 12px", borderRadius: 12, background: "transparent", border: `1px solid ${border}`, color: text, fontFamily: headFont, fontSize: 11, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2321}}, "Open Codex" )
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${tier === "venerable" ? "rgba(255,211,106,0.42)" : border}`, background: tier === "venerable" ? (D ? "rgba(255,211,106,0.055)" : "rgba(255,211,106,0.09)") : cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2324}}
            , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2325}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: tier === "venerable" ? "#d8a34d" : textDim, letterSpacing: "0.16em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2326}}, "Hall Of Venerables"  )
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2327}}, tier === "venerable" ? "Eligible" : "Locked")
            )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.7, fontFamily: "'IM Fell English', Georgia, serif", marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2329}}
              , tier === "venerable"
                ? "Manage Venerable Listing and preview the Hall entry reserved for ascended profiles."
                : "The Hall opens to Venerable profiles. Realm frame and Codex progress determine the displayed honor."
            )
            , React.createElement('button', { onClick: onOpenHall, style: { width: "100%", padding: "10px 12px", borderRadius: 12, background: tier === "venerable" ? "rgba(255,211,106,0.12)" : "transparent", border: `1px solid ${tier === "venerable" ? "rgba(255,211,106,0.42)" : border}`, color: text, fontFamily: headFont, fontSize: 11, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2334}}, "Hall Of Venerables"  )
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2337}}
            , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2338}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2339}}, "Bookmarks")
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2340}}, bookmarks.length, " saved" )
            )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.7, fontFamily: "'IM Fell English', Georgia, serif", marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2342}}
              , bookmarks.length ? "Your saved chapters and passages are available here." : "No bookmarks yet. Save a chapter or passage while reading."
            )
            , React.createElement('button', { onClick: () => {
              if (!isEmailBound) { onBindAccount(); return; }
              onOpenBookmarks();
            }, style: { width: "100%", padding: "10px 12px", borderRadius: 12, background: "transparent", border: `1px solid ${border}`, color: text, fontFamily: headFont, fontSize: 11, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2345}}, "Open Bookmarks" )
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2351}}
            , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2352}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2353}}, "Highlights")
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2354}}, annotations.filter(i => i.type === "highlight").length, " saved" )
            )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.7, fontFamily: "'IM Fell English', Georgia, serif", marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2356}}
              , annotations.filter(i => i.type === "highlight").length ? "Review your highlighted passages." : "No highlights yet. Long-press a passage while reading."
            )
            , React.createElement('button', { onClick: () => {
              if (!isEmailBound) { onBindAccount(); return; }
              onOpenHighlights();
            }, style: { width: "100%", padding: "10px 12px", borderRadius: 12, background: "transparent", border: `1px solid ${border}`, color: text, fontFamily: headFont, fontSize: 11, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2359}}, "Open Highlights" )
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2365}}
            , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2366}}
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2367}}, "Notes")
              , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2368}}, annotations.filter(i => i.type === "note").length, " saved" )
            )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.7, fontFamily: "'IM Fell English', Georgia, serif", marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2370}}
              , annotations.filter(i => i.type === "note").length ? "Review your personal thoughts and annotations." : "No notes yet. Long-press a passage while reading."
            )
            , React.createElement('button', { onClick: () => {
              if (!isEmailBound) { onBindAccount(); return; }
              onOpenNotes();
            }, style: { width: "100%", padding: "10px 12px", borderRadius: 12, background: "transparent", border: `1px solid ${border}`, color: text, fontFamily: headFont, fontSize: 11, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2373}}, "Open Notes" )
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2379}}
            , React.createElement('button', { onClick: () => setManageOpen(v => !v), style: { width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "transparent", border: "none", color: text, cursor: "pointer", padding: 0, fontFamily: headFont, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2380}}
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2381}}, "Account Details" )
              , React.createElement('span', { style: { color: textDim, display: "inline-flex", alignItems: "center", gap: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2382}}
                , manageOpen ? "▲" : "✎ Edit"
              )
            )

            , manageOpen && (
              React.createElement('div', { style: { marginTop: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2388}}
                , React.createElement('label', { style: { display: "block", fontSize: 10, color: textDim, marginBottom: 5, fontFamily: headFont, textTransform: "uppercase", letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2389}}, "Display Name" )
                , React.createElement('input', { value: editName, onChange: e => { setEditName(e.target.value); setSaveErr(""); setSaveMsg(""); }, placeholder: "Your display name"  , style: { width: "100%", padding: "10px 14px", borderRadius: 12, fontSize: 13, background: D ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)", border: `1px solid ${border}`, color: text, fontFamily: "inherit", outline: "none", marginBottom: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2390}} )

                , React.createElement('label', { style: { display: "block", fontSize: 10, color: textDim, marginBottom: 6, fontFamily: headFont, textTransform: "uppercase", letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2392}}, "Default Avatar" )
                , React.createElement('div', { style: { fontSize: 10.5, color: textDim, lineHeight: 1.5, marginBottom: 9, fontFamily: "'IM Fell English', Georgia, serif" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2393}}, "Choose an avatar for your profile. Frosted avatars unlock after ascending to their required realm."

                )
                , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(78px, 1fr))", gap: 9, marginBottom: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2396}}
                  , defaultAvatars.map(a => {
                    const chosen = activeAvatarId === a.id;
                    const locked = !avatarUnlocked(a);
                    return (
                      React.createElement('button', { key: a.id, onClick: () => chooseAvatar(a.id), title: locked ? `${a.label} · Requires ${avatarTierLabel(a.requiredTier)}` : a.label, style: {
                        minHeight: 104,
                        borderRadius: 14,
                        border: `1px solid ${chosen ? avatarCfg.accent + "aa" : locked ? border : border}`,
                        background: chosen ? `${avatarCfg.accent}16` : locked
                          ? `linear-gradient(180deg, ${tierColorForAvatar(a.requiredTier)}20, ${tierColorForAvatar(a.requiredTier)}08)`
                          : (D ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.035)"),
                        color: text,
                        cursor: locked ? "not-allowed" : "pointer",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 3,
                        boxShadow: chosen ? `0 0 16px ${avatarCfg.accent}22` : locked ? `inset 0 0 18px ${tierColorForAvatar(a.requiredTier)}22` : "none",
                        backdropFilter: locked ? "blur(2px)" : "none",
                        WebkitBackdropFilter: locked ? "blur(2px)" : "none",
                      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2401}}
                        , React.createElement('div', { style: { position: "relative" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2419}}
                          , renderAvatarImage(a, 48)
                          , locked && React.createElement('div', { style: { position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,255,255,0.22), ${tierColorForAvatar(a.requiredTier)}44 42%, rgba(0,0,0,0.34))`, backdropFilter: "blur(2px) saturate(1.25)", WebkitBackdropFilter: "blur(2px) saturate(1.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff8d8", fontSize: 13, border: `1px solid ${tierColorForAvatar(a.requiredTier)}88`, boxShadow: `inset 0 0 14px ${tierColorForAvatar(a.requiredTier)}55` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2421}}, "锁")
                        )
                        , React.createElement('span', { style: { fontFamily: headFont, fontSize: 8.5, letterSpacing: "0.07em", textTransform: "uppercase", color: chosen ? avatarCfg.accent : textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2423}}, a.label)
                        , locked && React.createElement('span', { style: { fontFamily: headFont, fontSize: 6.8, letterSpacing: "0.08em", textTransform: "uppercase", color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2424}}, avatarTierLabel(a.requiredTier))
                      )
                    );
                  })
                )

                , React.createElement('label', { style: { display: "block", fontSize: 10, color: textDim, marginBottom: 5, fontFamily: headFont, textTransform: "uppercase", letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2430}}, "Email")
                , React.createElement('input', { value: editEmail, disabled: isEmailBound, onChange: e => { setEditEmail(e.target.value); setSaveErr(""); setSaveMsg(""); }, placeholder: isEmailBound ? "Managed by login" : "your@email.com", style: { width: "100%", padding: "10px 14px", borderRadius: 12, fontSize: 13, background: isEmailBound ? (D ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.025)") : (D ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"), border: `1px solid ${border}`, color: text, fontFamily: "inherit", outline: "none", opacity: isEmailBound ? 0.75 : 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2431}} )
                , React.createElement('div', { style: { fontSize: 10, color: textDim, marginTop: 7, lineHeight: 1.5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2432}}, isEmailBound ? "This email comes from your logged-in account." : "Optional for guests. Login with email to sync across devices.")
                , (saveMsg || saveErr) && React.createElement('div', { style: { marginTop: 10, fontSize: 11, color: saveErr ? "tomato" : (D ? "#d8f0d8" : "#355b1f"), lineHeight: 1.5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2433}}, saveErr || saveMsg)
                , React.createElement('div', { style: { display: "grid", gap: 8, marginTop: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2434}}
                  , React.createElement('button', { onClick: handleSave, disabled: saving, style: { width: "100%", padding: "11px 20px", borderRadius: 14, background: D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.20)" : "rgba(0,0,0,0.08)", border: `1px solid ${border}`, color: text, fontFamily: headFont, fontSize: 12, fontWeight: 600, cursor: "pointer", opacity: saving ? 0.7 : 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2435}}, saving ? "Saving…" : "Save Changes")
                )
              )
            )
          )

          , React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 18, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2441}}
            , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2442}}, "Account Access" )
            , React.createElement('div', { style: { fontSize: 12.5, color: text, lineHeight: 1.65, fontFamily: "'IM Fell English', Georgia, serif", marginBottom: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2443}}
              , isEmailBound ? "You are logged in. Your account can sync access and progress across devices." : "Login to keep purchases and progress tied to your account."
            )
            , !isEmailBound ? (
              React.createElement('button', { onClick: onBindAccount, style: { width: "100%", padding: "11px 20px", borderRadius: 14, background: D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.07)", border: `1px solid ${borderStrong}`, color: text, fontFamily: headFont, fontSize: 12, fontWeight: 600, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2447}}, "Login with Email"  )
            ) : (
              React.createElement('button', { onClick: onSignOut, style: { width: "100%", padding: "11px 20px", borderRadius: 14, background: "transparent", border: `1px solid ${border}`, color: textDim, fontFamily: headFont, fontSize: 12, fontWeight: 600, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2449}}, "Sign Out" )
            )
            , React.createElement('button', { onClick: copyDeviceId, style: { width: "100%", marginTop: 8, padding: "10px 16px", borderRadius: 12, background: "transparent", border: `1px solid ${border}`, color: textDim, fontFamily: headFont, fontSize: 11, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2451}}, "Copy Device ID"  )
          )
        )
      )
    )
  );
}

function HallOfVenerablesModal({ open, onClose, D, S, username, email, deviceId, tier, tierName, codexCount, totalGu, accountMode, getAuthHeaders }) {
  const [optedIn, setOptedIn] = useState(() => {
    try { return localStorage.getItem("renzu_hall_opt_in") === "1"; } catch (_) { return false; }
  });
  const [hallEntries, setHallEntries] = useState([]);
  const [hallLoading, setHallLoading] = useState(false);
  const [hallMsg, setHallMsg] = useState("");
  const [hallErr, setHallErr] = useState("");
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,211,106,0.42)" : "rgba(190,130,36,0.45)";
  const surface = D ? "rgba(8,8,10,0.96)" : S ? "rgba(245,230,200,0.96)" : "rgba(255,250,240,0.96)";
  const pageBg = D ? "#050507" : S ? "linear-gradient(170deg, #e2c985 0%, #d0ae62 50%, #e1c57f 100%)" : "#f6f2ea";
  const cardBg = D ? "rgba(255,255,255,0.04)" : S ? "rgba(139,94,26,0.08)" : "rgba(0,0,0,0.03)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const bodyFont = "'IM Fell English', Georgia, serif";
  const displayName = (username || "Unnamed Cultivator").trim() || "Unnamed Cultivator";
  const eligible = tier === "venerable";
  const complete = totalGu > 0 && codexCount >= totalGu;
  const frameSrc = complete ? "/assets/avatar-frame-myriad.webp" : tier === "venerable" ? "/assets/avatar-frame-venerable.webp" : tier === "gu_immortal" ? "/assets/avatar-frame-guimmortal.webp" : tier === "gu_master" ? "/assets/avatar-frame-gumaster.webp" : "/assets/avatar-frame-mortal.webp";

  function hash(value) {
    let h = 2166136261;
    const str = String(value || "");
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  const picked = (() => {
    try { return localStorage.getItem("renzu_avatar_choice") || ""; } catch (_) { return ""; }
  })();
  const avatarId = picked && /avatar_\d+/.test(picked)
    ? picked.replace("avatar_", "")
    : String((hash(`${displayName}|${email || ""}|${deviceId || ""}`) % 17) + 1).padStart(2, "0");
  const avatarSrc = `/assets/avatars/avatar-${avatarId}.webp`;

  async function loadHallEntries() {
    setHallLoading(true);
    setHallErr("");
    try {
      const authHeaders = await _optionalChain([getAuthHeaders, 'optionalCall', _45 => _45(), 'access', _46 => _46.catch, 'call', _47 => _47(() => ({}))]);
      const res = await fetch("/api/hall", { method: "GET", headers: { ...(authHeaders || {}) } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.error || "Could not load Hall entries.");
      const entries = Array.isArray(data.entries) ? data.entries : Array.isArray(data.list) ? data.list : [];
      setHallEntries(entries);
      if (typeof data.optedIn === "boolean") {
        setOptedIn(data.optedIn);
        try { localStorage.setItem("renzu_hall_opt_in", data.optedIn ? "1" : "0"); } catch (_) {}
      }
    } catch (err) {
      setHallErr(_optionalChain([err, 'optionalAccess', _48 => _48.message]) || "Could not load Hall entries.");
    } finally {
      setHallLoading(false);
    }
  }

  useEffect(() => { if (open) loadHallEntries(); }, [open]);

  async function setHallOptIn(next) {
    setHallMsg("");
    setHallErr("");
    setOptedIn(next);
    try { localStorage.setItem("renzu_hall_opt_in", next ? "1" : "0"); } catch (_) {}
    try {
      const authHeaders = await _optionalChain([getAuthHeaders, 'optionalCall', _49 => _49()]);
      if (!_optionalChain([authHeaders, 'optionalAccess', _50 => _50.Authorization])) {
        setHallMsg(next ? "Login required before Venerable Listing can sync." : "Venerable Listing disabled locally.");
        return;
      }
      const res = await fetch("/api/hall", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders },
        body: JSON.stringify({ optIn: next, avatarChoice: `avatar_${avatarId}`, codexCount, totalGu, username: displayName })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.error || "Could not update Venerable Listing.");
      setHallMsg(next ? "Venerable Listing enabled." : "Venerable Listing disabled.");
      const entries = Array.isArray(data.entries) ? data.entries : Array.isArray(data.list) ? data.list : [];
      setHallEntries(entries);
    } catch (err) {
      setHallErr(_optionalChain([err, 'optionalAccess', _51 => _51.message]) || "Could not update Venerable Listing.");
    }
  }

  return (
    React.createElement('div', { style: { position: "fixed", inset: 0, zIndex: 10003, background: pageBg, color: text, overflowY: "auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2547}}
      , React.createElement('div', { style: { position: "sticky", top: 0, zIndex: 2, background: surface, backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", borderBottom: `1px solid ${border}` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2548}}
        , React.createElement('div', { style: { maxWidth: 960, margin: "0 auto", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2549}}
          , React.createElement('button', { onClick: onClose, style: { background: "transparent", border: "none", color: textDim, cursor: "pointer", fontFamily: headFont, fontSize: 12, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2550}}, "← Back" )
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2551}}, "Hall Of Venerables"  )
          , React.createElement('div', { style: { width: 48 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2552}} )
        )
      )

      , React.createElement('div', { style: { maxWidth: 960, margin: "0 auto", padding: "24px 18px 48px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2556}}
        , React.createElement('div', { style: { textAlign: "center", marginBottom: 18 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2557}}
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 22, color: text, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2558}}, "Hall Of Venerables"  )
          , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 13, color: textDim, lineHeight: 1.65, maxWidth: 620, margin: "0 auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2559}}, "A roll of ascended profiles. Venerables may be listed by choice; full Codex refinement bears the Myriad aura."

          )
        )

        , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2564}}
          , React.createElement('div', { style: { padding: "18px", borderRadius: 22, border: `1px solid ${eligible ? borderStrong : border}`, background: eligible ? (D ? "rgba(255,211,106,0.08)" : "rgba(255,211,106,0.12)") : cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2565}}
            , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: eligible ? "#d8a34d" : textDim, marginBottom: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2566}}, "Hall Entry Preview"  )
            , React.createElement('div', { style: { display: "flex", gap: 14, alignItems: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2567}}
              , React.createElement('div', { style: { width: 108, height: 108, position: "relative", flex: "0 0 108px", display: "flex", alignItems: "center", justifyContent: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2568}}
                , React.createElement('div', { style: { position: "absolute", inset: 18, borderRadius: "50%", background: D ? "rgba(0,0,0,0.36)" : "rgba(255,255,255,0.28)", overflow: "hidden" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2569}}
                  , React.createElement('img', { src: avatarSrc, alt: "", style: { width: "112%", height: "112%", objectFit: "cover", objectPosition: "center", transform: "translate(-5%, -4%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2570}} )
                )
                , React.createElement('img', { src: frameSrc, alt: "", style: { position: "absolute", inset: -4, width: "calc(100% + 8px)", height: "calc(100% + 8px)", objectFit: "contain", filter: "drop-shadow(0 0 18px rgba(216,163,77,0.32))" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2572}} )
              )
              , React.createElement('div', { style: { minWidth: 0, flex: 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2574}}
                , React.createElement('div', { style: { fontFamily: headFont, fontSize: 17, color: text, marginBottom: 5, overflowWrap: "anywhere" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2575}}, displayName)
                , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: eligible ? "#d8a34d" : textDim, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2576}}, tierName)
                , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 12.5, color: textDim, lineHeight: 1.55 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2577}}, codexCount, "/", totalGu, " Legends Gu refined"   )
                , complete && React.createElement('div', { style: { marginTop: 7, fontFamily: headFont, fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "#ffd36a" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2578}}, "Myriad Gu Refined"  )
              )
            )
            , React.createElement('div', { style: { marginTop: 14, padding: "12px", borderRadius: 16, border: `1px solid ${border}`, background: D ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.035)", fontFamily: bodyFont, fontSize: 12.4, color: textDim, lineHeight: 1.6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2581}}
              , eligible
                ? "Venerable Listing is available. Enable it to appear in the Ascendant Roll."
                : "Venerable realm required before Venerable Listing opens."
            )
            , React.createElement('button', { onClick: () => setHallOptIn(!optedIn), disabled: !eligible, style: { marginTop: 12, width: "100%", padding: "11px 14px", borderRadius: 14, border: `1px solid ${eligible ? borderStrong : border}`, background: optedIn ? "rgba(255,211,106,0.16)" : "transparent", color: eligible ? text : textDim, cursor: eligible ? "pointer" : "default", fontFamily: headFont, fontSize: 11, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2586}}
              , eligible ? (optedIn ? "Venerable Listing Enabled" : "Enable Venerable Listing") : "Venerable Realm Required"
            )
            , (hallMsg || hallErr) && React.createElement('div', { style: { marginTop: 10, fontFamily: bodyFont, fontSize: 12, color: hallErr ? "tomato" : textDim, lineHeight: 1.5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2589}}, hallErr || hallMsg)
          )

          , React.createElement('div', { style: { padding: "18px", borderRadius: 22, border: `1px solid ${border}`, background: cardBg }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2592}}
            , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: textDim, marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2593}}, "Hall Rules" )
            , React.createElement('div', { style: { display: "grid", gap: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2594}}
              , [
                ["Ascend", "Only Venerable profiles may enter the Hall."],
                ["Refine", "Codex completion adds the Myriad aura to the Hall frame."],
                ["Consent", "Venerable Listing is optional. No profile appears without consent."],
                ["Glory", "The Hall displays username, realm, avatar, Codex progress, and ascension date."],
              ].map(([t,d]) => (
                React.createElement('div', { key: t, style: { padding: "11px 12px", borderRadius: 15, border: `1px solid ${border}`, background: D ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.025)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2601}}
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, color: text, marginBottom: 3 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2602}}, t)
                  , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 12.2, color: textDim, lineHeight: 1.55 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2603}}, d)
                )
              ))
            )
          )
        )

        , React.createElement('div', { style: { marginTop: 14, padding: "16px", borderRadius: 22, border: `1px dashed ${border}`, background: D ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.025)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2610}}
          , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2611}}
            , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2612}}, "Ascendant Roll" )
            , React.createElement('button', { onClick: loadHallEntries, style: { border: `1px solid ${border}`, borderRadius: 999, padding: "6px 10px", background: "transparent", color: textDim, fontFamily: headFont, fontSize: 9, cursor: "pointer" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2613}}, hallLoading ? "Loading" : "Refresh")
          )
          , hallLoading ? (
            React.createElement('div', { style: { textAlign: "center", padding: "22px 10px", fontFamily: bodyFont, fontSize: 12.5, color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2616}}, "Opening the Hall…"  )
          ) : hallEntries.length ? (
            React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2618}}
              , hallEntries.map((entry, idx) => {
                const rawAvatar = String(entry.avatarChoice || entry.avatar_choice || entry.avatarId || entry.avatar_id || "avatar_01");
                const entryAvatar = rawAvatar.replace("avatar_", "").padStart(2, "0");
                const entryComplete = !!entry.isMyriad || !!entry.is_myriad;
                const entryFrame = entryComplete ? "/assets/avatar-frame-myriad.webp" : "/assets/avatar-frame-venerable.webp";
                return (
                  React.createElement('div', { key: entry.userId || entry.id || idx, style: { padding: "12px", borderRadius: 18, border: `1px solid ${entryComplete ? "rgba(255,211,106,0.48)" : border}`, background: entryComplete ? (D ? "rgba(255,211,106,0.06)" : "rgba(255,211,106,0.10)") : (D ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.025)") }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2625}}
                    , React.createElement('div', { style: { display: "flex", gap: 12, alignItems: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2626}}
                      , React.createElement('div', { style: { width: 72, height: 72, position: "relative", flex: "0 0 72px", display: "flex", alignItems: "center", justifyContent: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2627}}
                        , React.createElement('div', { style: { position: "absolute", inset: 13, borderRadius: "50%", background: D ? "rgba(0,0,0,0.36)" : "rgba(255,255,255,0.28)", overflow: "hidden" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2628}}
                          , React.createElement('img', { src: `/assets/avatars/avatar-${entryAvatar}.webp`, alt: "", style: { width: "112%", height: "112%", objectFit: "cover", objectPosition: "center", transform: "translate(-5%, -4%)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2629}} )
                        )
                        , React.createElement('img', { src: entryFrame, alt: "", style: { position: "absolute", inset: -3, width: "calc(100% + 6px)", height: "calc(100% + 6px)", objectFit: "contain" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2631}} )
                      )
                      , React.createElement('div', { style: { minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2633}}
                        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 13.5, color: text, overflowWrap: "anywhere" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2634}}, entry.username || "Unnamed Venerable")
                        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 8.5, letterSpacing: "0.13em", textTransform: "uppercase", color: "#d8a34d", marginTop: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2635}}, entry.title || "Venerable")
                        , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 11.5, color: textDim, marginTop: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2636}}, _nullishCoalesce(_nullishCoalesce(entry.codexCount, () => ( entry.codex_count)), () => ( 0)), "/", _nullishCoalesce(_nullishCoalesce(entry.totalGu, () => ( entry.total_gu)), () => ( totalGu)), " Gu refined"  )
                        , entryComplete && React.createElement('div', { style: { fontFamily: headFont, fontSize: 8, letterSpacing: "0.13em", textTransform: "uppercase", color: "#ffd36a", marginTop: 5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2637}}, "Myriad Gu Refined"  )
                      )
                    )
                  )
                );
              })
            )
          ) : (
            React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 12.5, color: textDim, lineHeight: 1.6, textAlign: "center", padding: "20px 10px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2645}}, "No Venerable Listings yet."

            )
          )
        )
      )
    )
  );
}

function CodexModal({ open, onClose, D, S, collectedGu, accountMode, currentTier, onSignIn }) {
  const [filter, setFilter] = useState("all");
  const [activeId, setActiveId] = useState(null);
  if (!open) return null;

  const border = D ? "rgba(255,255,255,0.10)" : S ? "rgba(180,130,40,0.40)" : "rgba(0,0,0,0.12)";
  const borderStrong = D ? "rgba(255,255,255,0.20)" : S ? "rgba(120,80,20,0.55)" : "rgba(0,0,0,0.22)";
  const surface = D ? "rgba(8,8,10,0.92)" : S ? "rgba(245,230,200,0.92)" : "rgba(255,255,255,0.92)";
  const pageBg = D ? "#050507" : S ? "linear-gradient(170deg, #e2c985 0%, #d0ae62 50%, #e1c57f 100%)" : "#f6f2ea";
  const cardBg = D ? "rgba(255,255,255,0.04)" : S ? "rgba(139,94,26,0.08)" : "rgba(0,0,0,0.03)";
  const text = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textDim = D ? "#9a9890" : S ? "#7a4e18" : "#6a6660";
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const bodyFont = "'IM Fell English', Georgia, serif";
  const isEmailBound = accountMode === "email";
  const localOwnedList = Array.isArray(collectedGu) ? collectedGu : [];
  const ownedList = isEmailBound ? localOwnedList : [];
  const ownedMap = new Map(ownedList.map(g => [g.id, g]));
  const refinedList = ownedList.filter(g => codexIsEffectivelyRefined(g, currentTier));
  const traceList = ownedList.filter(g => codexEffectiveStatus(g, currentTier) === "trace");
  const refinedCount = refinedList.length;
  const traceCount = traceList.length;
  const totalGu = GU_POOL_ORDERED.length;
  const codexPct = totalGu > 0 ? Math.round((refinedCount / totalGu) * 100) : 0;
  const latestEntry = refinedList[refinedList.length - 1] || traceList[traceList.length - 1] || null;
  const latestGu = latestEntry ? {
    ...latestEntry,
    ...(GU_BY_ID[latestEntry.id] || {}),
    status: latestEntry.status,
    source: latestEntry.source,
    tracedAt: latestEntry.tracedAt,
    refinedAt: latestEntry.refinedAt
  } : null;
  const currentRealmLabel = realmLabelFromRank(realmRank(currentTier));
  const codexComplete = totalGu > 0 && refinedCount >= totalGu;
  const pathStats = [
    { id: "gu_master", label: "Mortal Path", short: "Mortal", color: "#d8a34d" },
    { id: "gu_immortal", label: "Immortal Path", short: "Immortal", color: "#62e8ff" },
    { id: "venerable", label: "Venerable Path", short: "Venerable", color: "#ffd36a" },
  ].map(path => {
    const total = GU_POOL_ORDERED.filter(g => g.tier === path.id).length;
    const refined = ownedList.filter(g => (_optionalChain([GU_BY_ID, 'access', _52 => _52[g.id], 'optionalAccess', _53 => _53.tier]) || g.tier) === path.id && codexIsEffectivelyRefined(g, currentTier)).length;
    const traces = ownedList.filter(g => (_optionalChain([GU_BY_ID, 'access', _54 => _54[g.id], 'optionalAccess', _55 => _55.tier]) || g.tier) === path.id && codexEffectiveStatus(g, currentTier) === "trace").length;
    return { ...path, total, refined, traces, pct: total ? Math.round((refined / total) * 100) : 0 };
  });

  const filters = [
    { id: "all", label: "All", count: totalGu },
    { id: "refined", label: "Refined", count: refinedCount },
    { id: "trace", label: "Traces", count: traceCount },
    ...pathStats.map(p => ({ id: p.id, label: p.label, count: p.total })),
  ];

  const visibleGu = GU_POOL_ORDERED.filter(g => {
    const entry = ownedMap.get(g.id);
    const status = codexEffectiveStatus(entry, currentTier);
    if (filter === "refined") return status === "refined";
    if (filter === "trace") return status === "trace";
    if (filter === "all") return true;
    return (g.tier || "") === filter;
  });

  const activeBase = activeId ? GU_POOL_ORDERED.find(g => g.id === activeId) : null;
  const activeOwned = activeId ? ownedMap.get(activeId) : null;
  const activeGu = activeBase ? {
    ...(activeOwned || {}),
    ...activeBase,
    status: _optionalChain([activeOwned, 'optionalAccess', _56 => _56.status]),
    source: _optionalChain([activeOwned, 'optionalAccess', _57 => _57.source]),
    tracedAt: _optionalChain([activeOwned, 'optionalAccess', _58 => _58.tracedAt]),
    refinedAt: _optionalChain([activeOwned, 'optionalAccess', _59 => _59.refinedAt])
  } : latestGu;
  const activeEntry = activeGu ? ownedMap.get(activeGu.id) : null;
  const activeStatus = codexEffectiveStatus(activeEntry, currentTier);
  const activeIsRefined = activeStatus === "refined";
  const activeIsTrace = activeStatus === "trace";

  function tierColor(tier) {
    if (tier === "venerable") return "#ffd36a";
    if (tier === "gu_immortal") return "#62e8ff";
    if (tier === "hold") return "#8a8580";
    return "#d8a34d";
  }

  return (
    React.createElement('div', { style: { position: "fixed", inset: 0, zIndex: 10002, background: pageBg, color: text, overflowY: "auto" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2740}}
      , React.createElement('div', { style: { position: "sticky", top: 0, zIndex: 2, background: surface, backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", borderBottom: `1px solid ${border}` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2741}}
        , React.createElement('div', { style: { maxWidth: 920, margin: "0 auto", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2742}}
          , React.createElement('button', { onClick: onClose, style: { background: "transparent", border: "none", color: textDim, cursor: "pointer", fontFamily: headFont, fontSize: 12, letterSpacing: "0.08em" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2743}}, "← Back" )
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 14, letterSpacing: "0.12em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2744}}, "Codex")
          , React.createElement('div', { style: { width: 48 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2745}} )
        )
      )

      , React.createElement('div', { style: { maxWidth: 920, margin: "0 auto", padding: "22px 18px 44px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2749}}
        , React.createElement('div', { style: { textAlign: "center", marginBottom: 18 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2750}}
          , React.createElement('div', { style: { fontSize: 34, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2751}}, "🕸️")
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 20, fontWeight: 700, marginBottom: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2752}}, isEmailBound ? "Your Gu Codex" : "Gu Codex Preview")
          , React.createElement('div', { style: { fontSize: 11, color: textDim, fontFamily: bodyFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2753}}, refinedCount, " of "  , totalGu, " refined · "   , traceCount, " traces · "   , codexPct, "% complete" )
        )

        , !isEmailBound && (
          React.createElement('div', { style: {
            padding: "14px 14px 13px",
            borderRadius: 18,
            border: `1px solid ${borderStrong}`,
            background: D ? "rgba(255,255,255,0.055)" : S ? "rgba(139,94,26,0.12)" : "rgba(0,0,0,0.045)",
            marginBottom: 14,
            textAlign: "center"
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2757}}
            , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: textDim, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2765}}, "Preview Mode" )
            , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 12.5, color: text, lineHeight: 1.6, marginBottom: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2766}}, "Login to save your Codex traces, refined Gu, and progress across devices."

            )
            , React.createElement('button', { onClick: onSignIn, style: {
              padding: "9px 14px",
              borderRadius: 999,
              border: `1px solid ${border}`,
              background: D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.07)",
              color: text,
              cursor: "pointer",
              fontFamily: headFont,
              fontSize: 11,
              letterSpacing: "0.08em"
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2769}}, "Login to start refining"   )
          )
        )

        , React.createElement('div', { style: { height: 8, borderRadius: 999, overflow: "hidden", background: D ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)", marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2783}}
          , React.createElement('div', { style: { width: `${codexPct}%`, height: "100%", background: S ? "linear-gradient(90deg, rgba(139,94,26,0.92), rgba(199,154,59,0.88))" : D ? "linear-gradient(90deg, rgba(255,211,106,0.55), rgba(98,232,255,0.45))" : "linear-gradient(90deg, rgba(80,45,10,0.42), rgba(216,163,77,0.64))" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2784}} )
        )

        , React.createElement('div', { style: { padding: "12px 14px", borderRadius: 16, border: `1px solid ${border}`, background: cardBg, color: textDim, fontFamily: bodyFont, fontSize: 12.2, lineHeight: 1.6, marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2787}}, "Gu are never duplicated. They are perceived as traces, refined through reading/listening/saved actions, then deepened by repeated encounters. Each Gu has a refinement gate; your current realm determines which Gu can fully submit to you."

          , React.createElement('div', { style: { marginTop: 7, fontFamily: headFont, fontSize: 9.5, letterSpacing: "0.12em", textTransform: "uppercase", color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2789}}, "Current Realm · "
               , currentRealmLabel
          )
        )

        , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10, marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2794}}
          , pathStats.map(path => (
            React.createElement('button', { key: path.id, onClick: () => setFilter(path.id), style: {
              textAlign: "left",
              padding: "12px 12px 11px",
              borderRadius: 16,
              border: `1px solid ${filter === path.id ? path.color + "88" : border}`,
              background: filter === path.id ? `${path.color}18` : cardBg,
              cursor: "pointer",
              color: text,
              boxShadow: filter === path.id ? `0 0 18px ${path.color}22` : "none",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2796}}
              , React.createElement('div', { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2806}}
                , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: path.color }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2807}}, path.short)
                , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2808}}, path.total, " Gu" )
              )
              , React.createElement('div', { style: { height: 6, borderRadius: 999, background: D ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)", overflow: "hidden", marginBottom: 7 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2810}}
                , React.createElement('div', { style: { width: `${path.pct}%`, height: "100%", background: path.color, boxShadow: `0 0 14px ${path.color}66` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2811}} )
              )
              , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 11.5, color: textDim }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2813}}
                , path.refined === path.total && path.total
                  ? "Path complete"
                  : `${path.refined} refined${path.traces ? ` · ${path.traces} trace${path.traces === 1 ? "" : "s"}` : ""}`
              )
            )
          ))
        )

        , React.createElement('div', { style: { padding: "13px 14px", borderRadius: 18, border: `1px solid ${codexComplete ? "rgba(255,211,106,0.65)" : border}`, background: codexComplete ? (D ? "rgba(255,211,106,0.10)" : "rgba(255,211,106,0.16)") : cardBg, marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2822}}
          , React.createElement('div', { style: { fontFamily: headFont, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: codexComplete ? "#ffd36a" : textDim, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2823}}, "Codex Goal"

          )
          , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 12.4, lineHeight: 1.6, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2826}}
            , codexComplete
              ? "Myriad Gu refined. Your profile may bear the completed Codex aura."
              : "Refine every visible Legends Gu. Traces mark Gu that have noticed you, but will not submit until your realm is sufficient."
          )
        )

        , React.createElement('div', { style: { display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2833}}
          , filters.map(f => {
            const active = filter === f.id;
            return (
              React.createElement('button', { key: f.id, onClick: () => setFilter(f.id), style: {
                padding: "7px 11px", borderRadius: 999,
                border: `1px solid ${active ? borderStrong : border}`,
                background: active ? (D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.18)" : "rgba(0,0,0,0.07)") : "transparent",
                color: active ? text : textDim,
                cursor: "pointer", fontFamily: headFont, fontSize: 10, letterSpacing: "0.07em",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2837}}, f.label, typeof f.count !== "undefined" && React.createElement('span', { style: { opacity: 0.62, marginLeft: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2843}}, f.count))
            );
          })
        )

        , activeGu && (
          React.createElement('div', { style: { padding: "16px 16px 14px", borderRadius: 20, border: `1px solid ${borderStrong}`, background: cardBg, marginBottom: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2849}}
            , React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2850}}
              , React.createElement('div', { style: {
                width: 56, height: 56, borderRadius: 16,
                display: "flex", alignItems: "center", justifyContent: "center",
                border: `1px solid ${activeIsRefined ? tierColor(activeGu.tier) + "88" : activeIsTrace ? tierColor(activeGu.tier) + "55" : border}`,
                color: activeIsRefined || activeIsTrace ? tierColor(activeGu.tier) : textDim, fontFamily: headFont, fontSize: 28, fontWeight: 800,
                opacity: activeIsRefined ? 1 : activeIsTrace ? 0.56 : 0.35,
                boxShadow: activeIsRefined ? `0 0 22px ${tierColor(activeGu.tier)}33, inset 0 1px 0 rgba(255,255,255,0.10)` : activeIsTrace ? `0 0 14px ${tierColor(activeGu.tier)}22` : "none",
                background: D ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.035)"
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2851}}, activeIsRefined || activeIsTrace ? activeGu.symbol : "?")
              , React.createElement('div', { style: { flex: 1, minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2860}}
                , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2861}}
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 15, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2862}}, activeIsRefined || activeIsTrace ? activeGu.name : "Undiscovered Gu")
                  , _optionalChain([activeGu, 'optionalAccess', _60 => _60.tier]) && React.createElement('span', { style: { flexShrink: 0, border: `1px solid ${tierColor(activeGu.tier)}66`, color: tierColor(activeGu.tier), borderRadius: 999, padding: "3px 7px", fontFamily: headFont, fontSize: 8, letterSpacing: "0.10em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2863}}, requiredRealmLabel(activeGu))
                )
                , React.createElement('div', { style: { fontSize: 10, color: textDim, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2865}}, activeIsRefined ? "Refined" : activeIsTrace ? `Trace perceived · requires ${requiredRealmLabel(activeGu)}` : "Unknown path")
              )
            )
            , React.createElement('div', { style: { marginTop: 12, color: textDim, fontFamily: bodyFont, lineHeight: 1.65, fontSize: 12.5, fontStyle: "italic" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2868}}, "“"
              , activeIsRefined ? (activeGu.lore || "This Gu has submitted to your Codex.") : activeIsTrace ? `${activeGu.name} has sensed your realm and refuses full refinement. Ascend to ${requiredRealmLabel(activeGu)} to seize its true form.` : (isEmailBound ? "Continue reading and refining to reveal this Gu." : "Login to begin perceiving and refining Gu."), "”"
            )
            , activeGu && (activeIsRefined || activeIsTrace) && (
              React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginTop: 12 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2872}}
                , React.createElement('div', { style: { padding: "8px 10px", borderRadius: 12, border: `1px solid ${border}`, background: D ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.035)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2873}}
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 8, letterSpacing: "0.14em", textTransform: "uppercase", color: textDim, marginBottom: 3 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2874}}, "Rank")
                  , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 11.5, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2875}}, activeGu.publicRank || "Legendary / Unranked")
                )
                , React.createElement('div', { style: { padding: "8px 10px", borderRadius: 12, border: `1px solid ${border}`, background: D ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.035)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2877}}
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 8, letterSpacing: "0.14em", textTransform: "uppercase", color: textDim, marginBottom: 3 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2878}}, "Path")
                  , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 11.5, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2879}}, activeGu.publicPath || "Legends Mythos")
                )
                , React.createElement('div', { style: { padding: "8px 10px", borderRadius: 12, border: `1px solid ${border}`, background: D ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.035)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2881}}
                  , React.createElement('div', { style: { fontFamily: headFont, fontSize: 8, letterSpacing: "0.14em", textTransform: "uppercase", color: textDim, marginBottom: 3 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2882}}, "Source")
                  , React.createElement('div', { style: { fontFamily: bodyFont, fontSize: 11.5, color: text }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2883}}, _optionalChain([activeEntry, 'optionalAccess', _61 => _61.source]) || "Legends Codex")
                )
              )
            )
          )
        )

        , React.createElement('div', { style: { fontFamily: headFont, fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: textDim, textAlign: "center", margin: "2px 0 10px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2890}}, "Showing "
           , visibleGu.length, " Gu"
        )

        , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(92px, 116px))", justifyContent: "center", gap: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2894}}
          , visibleGu.map(g => {
            const entry = ownedMap.get(g.id);
            const status = codexEffectiveStatus(entry, currentTier);
            const refined = status === "refined";
            const traced = status === "trace";
            const tier = g.tier || "gu_master";
            const color = tierColor(tier);
            const selected = _optionalChain([activeGu, 'optionalAccess', _62 => _62.id]) === g.id;
            return (
              React.createElement('button', { key: g.id, onClick: () => {
                if (!isEmailBound && !entry) { onSignIn(); return; }
                setActiveId(g.id);
              }, title: entry ? `${g.name} — ${refined ? "refined" : "trace perceived"}` : "??? — undiscovered", style: {
                aspectRatio: "1/1", border: `1px solid ${selected ? color : refined ? borderStrong : traced ? color + "55" : border}`,
                borderRadius: 14,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 8,
                cursor: "pointer",
                background: refined ? (D ? "rgba(255,255,255,0.07)" : S ? "rgba(101,66,20,0.16)" : "rgba(0,0,0,0.06)") : traced ? (D ? "rgba(255,255,255,0.035)" : S ? "rgba(101,66,20,0.10)" : "rgba(0,0,0,0.04)") : (D ? "rgba(0,0,0,0.35)" : S ? "rgba(80,42,8,0.10)" : "rgba(0,0,0,0.04)"),
                boxShadow: selected ? `0 0 22px ${color}33` : traced ? `inset 0 0 16px ${color}12` : "none"
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2904}}
                , React.createElement('div', { style: { fontFamily: headFont, fontSize: 25, color: refined || traced ? color : textDim, opacity: refined ? 1 : traced ? 0.52 : 0.24, lineHeight: 1, textShadow: refined ? `0 0 8px ${color}66` : traced ? `0 0 6px ${color}33` : "none" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2915}}, refined || traced ? g.symbol : "?")
                , React.createElement('div', { style: { fontFamily: headFont, fontSize: 8, color: refined || traced ? text : textDim, opacity: refined ? 0.88 : traced ? 0.62 : 0.42, textAlign: "center", lineHeight: 1.2, marginTop: 7 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2916}}, refined || traced ? g.name : "???")
                , traced && React.createElement('div', { style: { marginTop: 5, fontFamily: headFont, fontSize: 7, letterSpacing: "0.10em", color, opacity: 0.78, textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2917}}, "Trace")
                , !refined && !traced && filter !== "all" && React.createElement('div', { style: { marginTop: 5, fontFamily: headFont, fontSize: 7, letterSpacing: "0.10em", color: textDim, opacity: 0.46, textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2918}}, requiredRealmLabel(g))
              )
            );
          })
        )

        , visibleGu.length === 0 && (
          React.createElement('div', { style: { padding: "32px 16px", textAlign: "center", color: textDim, border: `1px solid ${border}`, borderRadius: 18, marginTop: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2925}}, "Nothing in this view yet. Refine passages, finish narration, or ascend your realm to open more paths."

          )
        )
      )
    )
  );
}

function NavigationMenu({ open, onToggle, onClose, D, S, mode, onThemeCycle, onHome, onContinue, onProfile, onCodex, onHall, onTreasure, onBookmarks, onHighlights, onNotes, onSettings, onInstall, onBookmarkChapter, isReading, isChapterBookmarked, hasContinue }) {
  const border = D ? "rgba(255,255,255,0.12)" : S ? "rgba(180,130,40,0.42)" : "rgba(0,0,0,0.12)";
  const surface = D ? "#09090c" : S ? "#f2dfb6" : "#fffaf0";
  const text = D ? "#ece7db" : S ? "#2a1502" : "#11100d";
  const textDim = D ? "#9d998f" : S ? "#7a4e18" : "#706b64";
  const menuWrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeIfOutside(e) {
      const wrap = menuWrapRef.current;
      if (wrap && wrap.contains(e.target)) return;
      onClose();
    }
    // Capture phase: closes even if another app element stops propagation.
    document.addEventListener("pointerdown", closeIfOutside, true);
    document.addEventListener("touchstart", closeIfOutside, true);
    document.addEventListener("click", closeIfOutside, true);
    return () => {
      document.removeEventListener("pointerdown", closeIfOutside, true);
      document.removeEventListener("touchstart", closeIfOutside, true);
      document.removeEventListener("click", closeIfOutside, true);
    };
  }, [open, onClose]);

  const menuItems = [
    { id: "home", label: "Home", onClick: () => { onClose(); onHome(); }, disabled: false },
    { id: "profile", label: "Profile", onClick: () => { onClose(); onProfile(); }, disabled: false },
    { id: "codex", label: "Codex", onClick: () => { onClose(); onCodex(); }, disabled: false },
    { id: "hall", label: "Hall Of Venerables", onClick: () => { onClose(); onHall(); }, disabled: false },
    { id: "bookmarks", label: "Bookmarks", onClick: () => { onClose(); onBookmarks(); }, disabled: false },
    { id: "highlights", label: "Highlights", onClick: () => { onClose(); onHighlights(); }, disabled: false },
    { id: "notes", label: "Notes", onClick: () => { onClose(); onNotes(); }, disabled: false },
    { id: "treasure", label: "Treasure", onClick: () => { onClose(); onTreasure(); }, disabled: false },
    { id: "settings", label: "Settings", onClick: () => { onClose(); onSettings(); }, disabled: false },
    ...(isReading ? [
      { id: "bookmark-chapter", label: isChapterBookmarked ? "Unbookmark" : "Bookmark", onClick: () => { onClose(); onBookmarkChapter(); }, disabled: false },
    ] : []),
    { id: "theme", label: `Theme · ${mode === "light" ? "Light" : mode === "dark" ? "Dark" : "Scroll"}`, onClick: () => { onClose(); onThemeCycle(); }, disabled: false },
    { id: "install", label: "Install App", onClick: () => { onClose(); onInstall(); }, disabled: false },
  ];
  return (
    React.createElement(React.Fragment, null
      , open && (
        React.createElement('div', {
          onPointerDown: (e) => { e.preventDefault(); e.stopPropagation(); onClose(); },
          onClick: (e) => { e.preventDefault(); e.stopPropagation(); onClose(); },
          onTouchStart: (e) => { e.stopPropagation(); onClose(); },
          style: { position: "fixed", inset: 0, zIndex: 44, background: "transparent", WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2978}}
        )
      )
      , React.createElement('div', {
        ref: menuWrapRef,
        onPointerDown: (e) => e.stopPropagation(),
        onClick: (e) => e.stopPropagation(),
        style: { position: "relative", zIndex: 45, flexShrink: 0, marginRight: 2 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2985}}

        , React.createElement('button', { onClick: onToggle, 'aria-label': "Open menu" , style: {
          width: 34, height: 34, background: D ? "rgba(255,255,255,0.035)" : S ? "rgba(139,94,26,0.075)" : "rgba(0,0,0,0.035)",
          border: `1px solid ${border}`,
          borderRadius: 12,
          color: text,
          cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", padding: 0,
          flexShrink: 0,
          boxShadow: D ? "inset 0 1px 0 rgba(255,255,255,0.05)" : "inset 0 1px 0 rgba(255,255,255,0.55)"
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2991}}
          , open ? (
            React.createElement('svg', { width: "18", height: "18", viewBox: "0 0 24 24"   , fill: "none", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3002}}, React.createElement('path', { d: "M6 6l12 12M18 6 6 18"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3002}} ))
          ) : (
            React.createElement('svg', { width: "18", height: "18", viewBox: "0 0 24 24"   , fill: "currentColor", 'aria-hidden': "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3004}}, React.createElement('circle', { cx: "12", cy: "5", r: "1.8", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3004}}), React.createElement('circle', { cx: "12", cy: "12", r: "1.8", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3004}}), React.createElement('circle', { cx: "12", cy: "19", r: "1.8", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3004}}))
          )
        )

        , open && (
          React.createElement('div', { style: {
            position: "absolute",
            top: "calc(100% + 10px)",
            right: 0,
            width: "min(224px, calc(100vw - 36px))",
            background: surface,
            backdropFilter: "blur(22px)", WebkitBackdropFilter: "blur(22px)",
            border: `1px solid ${border}`,
            borderRadius: 16,
            boxShadow: D ? "0 18px 48px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.05)" : "0 18px 48px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.72)",
            padding: 6,
            animation: "fadeUp 0.16s ease both"
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3009}}
            , menuItems.map((item, i) => (
              React.createElement('button', { key: item.id, onClick: item.onClick, disabled: item.disabled, style: {
                width: "100%",
                display: "block",
                padding: "10px 12px",
                borderRadius: 10,
                border: "none",
                background: "transparent",
                color: item.disabled ? textDim : text,
                cursor: item.disabled ? "default" : "pointer",
                opacity: item.disabled ? 0.55 : 1,
                textAlign: "left",
                borderTop: i === 0 ? "none" : `1px solid ${D ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}`
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3023}}
                , React.createElement('div', { style: { fontFamily: "Metamorphous, Georgia, serif", fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3036}}, item.label)
              )
            ))
          )
        )
      )
    )
  );
}

// ─── Realm Ascension Gem — image hidden inside crystal, no card crop ─────────
function AscensionOverlay({ tier, onClose }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!tier) return;
    setReady(false);
    const t = setTimeout(() => setReady(true), 40);
    return () => clearTimeout(t);
  }, [tier]);

  if (!tier) return null;

  const cfgMap = {
    gu_master: {
      title: "Gu Master",
      seal: "蛊",
      image: "/assets/realm-gumaster.jpg",
      accent: "#d8a34d",
      accent2: "#8b3f16",
      core: "rgba(255,174,66,0.78)",
      glow: "rgba(216,120,45,0.42)",
      shadow: "rgba(80,28,6,0.64)",
      line: "Your aperture opens. Premium reading powers are now active.",
      benefits: ["Premium narration", "Ask Ren Zu restored", "Mortal-path Codex expanded"],
    },
    gu_immortal: {
      title: "Gu Immortal",
      seal: "仙",
      image: "/assets/realm-guimmortal.jpg",
      accent: "#62e8ff",
      accent2: "#1f7dff",
      core: "rgba(109,226,255,0.72)",
      glow: "rgba(82,207,255,0.40)",
      shadow: "rgba(4,36,78,0.62)",
      line: "Your immortal aperture opens. Higher paths now answer your call.",
      benefits: ["Expanded narration", "Unlimited Ask Ren Zu", "Immortal-path Codex opened"],
    },
    venerable: {
      title: "Venerable",
      seal: "尊",
      image: "/assets/realm-venerable.jpg",
      accent: "#ffd36a",
      accent2: "#fff5bd",
      core: "rgba(255,222,117,0.82)",
      glow: "rgba(255,211,106,0.48)",
      shadow: "rgba(92,58,4,0.66)",
      line: "You stand at the peak. Every path of refinement is open.",
      benefits: ["Unlimited narration", "Unlimited Ask Ren Zu", "All Codex paths opened"],
    },
  };

  const cfg = cfgMap[tier] || cfgMap.gu_master;
  const gemClip = "polygon(50% 0%, 73% 9%, 91% 30%, 82% 72%, 50% 100%, 18% 72%, 9% 30%, 27% 9%)";
  const innerClip = "polygon(50% 4%, 68% 14%, 82% 34%, 74% 68%, 50% 93%, 26% 68%, 18% 34%, 32% 14%)";

  return (
    React.createElement('div', {
      role: "dialog",
      'aria-modal': "true",
      'aria-label': `${cfg.title} ascension`,
      onClick: (e) => { if (e.target === e.currentTarget && onClose) onClose(); },
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 10040,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "max(18px, env(safe-area-inset-top, 18px)) 16px max(18px, env(safe-area-inset-bottom, 18px))",
        background: `radial-gradient(circle at 50% 42%, ${cfg.glow}, transparent 36%), linear-gradient(180deg, rgba(5,4,8,0.94), rgba(2,2,5,0.96))`,
        backdropFilter: "blur(9px)",
        WebkitBackdropFilter: "blur(9px)",
        overflow: "hidden",
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3103}}

      , React.createElement('style', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3122}}, `
        @keyframes realmGemIn {
          from { transform: translateY(18px) scale(.92); opacity: 0; filter: blur(5px); }
          to { transform: translateY(0) scale(1); opacity: 1; filter: blur(0); }
        }
        @keyframes realmGemFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }
        @keyframes realmGemCore {
          0%, 100% { opacity: .58; transform: scale(.98); }
          50% { opacity: .95; transform: scale(1.025); }
        }
        @keyframes realmGemSweep {
          from { transform: translateX(-130%) rotate(-18deg); opacity: 0; }
          35% { opacity: .82; }
          to { transform: translateX(130%) rotate(-18deg); opacity: 0; }
        }
        @keyframes realmTextIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .realm-gem-wrap, .realm-gem, .realm-gem-core, .realm-gem-sweep, .realm-gem-text { animation: none !important; transition: none !important; }
        }
      `)

      , React.createElement('div', { style: {
        width: "min(430px, 94vw)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        color: "#fff",
        opacity: ready ? 1 : 0,
        transform: ready ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 420ms ease, transform 420ms ease",
      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3149}}
        , React.createElement('div', {
          className: "realm-gem-wrap",
          style: {
            position: "relative",
            width: "min(245px, 58vw)",
            height: "min(380px, 76vw)",
            marginBottom: 22,
            animation: "realmGemIn 560ms cubic-bezier(.2,.9,.2,1) both, realmGemFloat 4200ms ease-in-out 900ms infinite",
            filter: `drop-shadow(0 34px 34px rgba(0,0,0,0.54)) drop-shadow(0 0 30px ${cfg.glow})`,
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3160}}

          , React.createElement('div', {
            className: "realm-gem",
            style: {
              position: "absolute",
              inset: 0,
              clipPath: gemClip,
              WebkitClipPath: gemClip,
              background: `linear-gradient(145deg, rgba(255,255,255,0.22), transparent 18%), linear-gradient(35deg, ${cfg.shadow}, ${cfg.core} 46%, rgba(255,255,255,0.18) 58%, ${cfg.shadow} 100%)`,
              border: `1px solid ${cfg.accent}`,
              boxShadow: `inset 0 0 42px rgba(0,0,0,0.60), inset 0 0 22px ${cfg.glow}, 0 0 42px ${cfg.glow}`,
              overflow: "hidden",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3171}}

            , React.createElement('img', {
              src: cfg.image,
              alt: "",
              'aria-hidden': "true",
              style: {
                position: "absolute",
                inset: "9% 7% 8%",
                width: "86%",
                height: "83%",
                objectFit: "contain",
                objectPosition: "center",
                opacity: 0.58,
                mixBlendMode: "screen",
                filter: "saturate(1.16) contrast(1.08)",
                pointerEvents: "none",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3184}}
            )
            , React.createElement('div', {
              className: "realm-gem-core",
              style: {
                position: "absolute",
                inset: "20% 28%",
                borderRadius: "45%",
                background: `radial-gradient(circle, rgba(255,255,255,0.82), ${cfg.core} 34%, transparent 68%)`,
                filter: "blur(9px)",
                animation: "realmGemCore 2300ms ease-in-out infinite",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3201}}
            )
            , React.createElement('div', { style: {
              position: "absolute",
              inset: "8% 10%",
              clipPath: innerClip,
              WebkitClipPath: innerClip,
              border: `1px solid rgba(255,255,255,0.18)`,
              background: "linear-gradient(115deg, rgba(255,255,255,0.14), transparent 28%, rgba(0,0,0,0.10) 56%, rgba(255,255,255,0.08))",
              boxShadow: "inset 0 0 28px rgba(255,255,255,0.08)",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3212}} )
            , React.createElement('div', { style: {
              position: "absolute",
              left: "49%",
              top: "8%",
              width: 1,
              height: "84%",
              background: `linear-gradient(180deg, transparent, ${cfg.accent}, transparent)`,
              opacity: 0.55,
              boxShadow: `0 0 18px ${cfg.accent}`,
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3221}} )
            , React.createElement('div', {
              className: "realm-gem-sweep",
              style: {
                position: "absolute",
                top: "15%",
                bottom: "8%",
                left: "-20%",
                width: "35%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.34), transparent)",
                animation: "realmGemSweep 1600ms ease-out 320ms 1 both",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3231}}
            )
          )

          , React.createElement('div', { style: {
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            width: 76,
            height: 76,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle, rgba(0,0,0,0.46), rgba(0,0,0,0.12), transparent 72%)",
            color: cfg.accent2,
            fontFamily: "Metamorphous, Georgia, serif",
            fontSize: 34,
            textShadow: `0 0 18px ${cfg.accent}, 0 0 34px ${cfg.glow}`,
            pointerEvents: "none",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3245}}
            , cfg.seal
          )
        )

        , React.createElement('div', { className: "realm-gem-text", style: { animation: "realmTextIn 520ms ease-out 180ms both" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3267}}
          , React.createElement('div', { style: {
            fontFamily: "Metamorphous, Georgia, serif",
            fontSize: 10.5,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: cfg.accent,
            marginBottom: 8,
            textShadow: `0 0 18px ${cfg.glow}`,
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3268}}, "Realm Ascended"

          )

          , React.createElement('h2', { style: {
            margin: 0,
            fontFamily: "Metamorphous, Georgia, serif",
            fontSize: "clamp(29px, 8vw, 42px)",
            lineHeight: 1.05,
            letterSpacing: "0.02em",
            color: "#fff",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3280}}
            , cfg.title
          )

          , React.createElement('p', { style: {
            margin: "13px auto 15px",
            maxWidth: 350,
            fontFamily: "Poppins, sans-serif",
            fontSize: 13.5,
            lineHeight: 1.65,
            color: "rgba(255,255,255,0.74)",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3291}}
            , cfg.line
          )

          , React.createElement('div', { style: { display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginBottom: 17 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3302}}
            , cfg.benefits.map((item) => (
              React.createElement('span', { key: item, style: {
                border: `1px solid rgba(255,255,255,0.10)`,
                background: "rgba(255,255,255,0.055)",
                color: "rgba(255,255,255,0.82)",
                borderRadius: 999,
                padding: "7px 10px",
                fontFamily: "Poppins, sans-serif",
                fontSize: 11.5,
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3304}}
                , item
              )
            ))
          )

          , React.createElement('button', {
            onClick: onClose,
            style: {
              minWidth: 156,
              border: "none",
              borderRadius: 999,
              padding: "12px 18px",
              background: `linear-gradient(135deg, ${cfg.accent}, ${cfg.accent2})`,
              color: tier === "gu_immortal" ? "#061015" : "#1a1004",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              letterSpacing: "0.04em",
              cursor: "pointer",
              boxShadow: `0 10px 28px ${cfg.glow}`,
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3318}}
, "Done"

          )
        )
      )
    )
  );
}


// ─── Main ─────────────────────────────────────────────────────────────────────
function RenZuReader() {
  // ── Font loader — runs in user's browser, not sandbox
  useEffect(() => {
    const fonts = [
      // Metamorphous: heavy medieval serif (closest to Morris Roman on Google Fonts)
      // IM Fell English: aged Renaissance body text (closest to Junicode on Google Fonts)
      "https://fonts.googleapis.com/css2?family=Metamorphous&family=IM+Fell+English:ital@0;1&family=Uncial+Antiqua&family=Cinzel+Decorative:wght@400;700&family=Poppins:ital,wght@0,300;0,400;1,300&family=Cormorant+Garamond:ital,wght@1,400;1,500&family=EB+Garamond:ital@1&display=swap"
    ];
    fonts.forEach(href => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
      }
    });
  }, []);

  // ── Sticky header on scroll ─────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      const contentEl = document.querySelector('[data-content-area]');
      if (contentEl) {
        setHeaderSticky(contentEl.scrollTop > 80);
      } else {
        setHeaderSticky(window.scrollY > 80);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    try {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
    } catch (_) {}

    // Fresh visits / refreshes should start at the archive header, not wherever
    // the browser last remembered the page scroll.
    setTimeout(() => {
      try { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); } catch (_) {}
    }, 0);
  }, []);

  // mode: "light" | "dark" | "scroll"
  // The intro is HTML now (#renzu-intro in index.html). React starts in the "already
  // entered" state so the reader is painted and interactive underneath it - then the
  // shell's renzu-intro-left event reveals it. This avoids a blank frame behind the fade.
  const [showIntro, setShowIntro]   = useState(false);
  const [mode, setMode]             = useState("light");
  const [query, setQuery]           = useState("");
  const [theme, setTheme]           = useState("all");
  const [themeOpen, setThemeOpen]   = useState(false);
  const [selected, setSelected]     = useState(null);
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading]   = useState(false);
  const [aiQuestion, setAiQuestion] = useState("");
  const [aiStreaming, setAiStreaming] = useState(false);
  const [hovered, setHovered]       = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const [voice, setVoice]           = useState("en-GB-Studio-B");
  const [voicePickerOpen, setVoicePickerOpen] = useState(false);
  const [speechRate, setSpeechRate]  = useState(1);
  const speechRateRef = useRef(1);
  const [accentRegion, setAccentRegion] = useState("british");
  const [highlightStart, setHighlightStart] = useState(0);
  const [selectionMenu, setSelectionMenu] = useState(null); // {x,y,text,sentenceIdx}
  const [readerSettingsOpen, setReaderSettingsOpen] = useState(false);
  const [showReaderSettingsPage, setShowReaderSettingsPage] = useState(false);
  const [showAudioSettingsPage, setShowAudioSettingsPage] = useState(false);
  const [readerSettings, setReaderSettings] = useState(() => {
    const defaults = {
      fontSize: 15,
      lineHeight: 2.05,
      textWidth: "comfort",
      paragraphSpacing: "comfort",
      justify: false
    };

    try {
      const saved = localStorage.getItem("renzu_reader_settings");
      if (saved) return { ...defaults, ...JSON.parse(saved) };
    } catch (_) {}

    return defaults;
  });
  const [bookmarks, setBookmarks] = useState([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [bookmarkBusy, setBookmarkBusy] = useState(false);
  const [showHighlights, setShowHighlights] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showSettingsHub, setShowSettingsHub] = useState(false);
  const [showLegal, setShowLegal] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showSavedHub, setShowSavedHub] = useState(false);
  const [annotations, setAnnotations] = useState([]);
  const [annotationBusy, setAnnotationBusy] = useState(false);
  const [noteEditor, setNoteEditor] = useState(null); // { text, sentenceIdx, existing }
  const chapterCanvasRef = useRef(null);
const chapterKeyRef = useRef(null);
  const [headerSticky, setHeaderSticky] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioPaused, setAudioPaused] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [audioStatus, setAudioStatus] = useState("");
  const [activeSentenceIdx, setActiveSentenceIdx] = useState(-1);
  const [activeSentenceEndIdx, setActiveSentenceEndIdx] = useState(-1);
  const selectionPlaybackRef = useRef(false);
  // ── Cultivation billing / essence state ───────────────────────────────
  const [deviceId, setDeviceId] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [accountMode, setAccountMode] = useState("device");
  const [readingProgress, setReadingProgress] = useState({
    lastChapterNum: "",
    lastChapterTitle: "",
    lastOpenedAt: "",
    chaptersRead: []
  });
  const [tier, setTier] = useState("mortal");
  const [dailyChatUsed, setDailyChatUsed] = useState(0);
  const [dailyAudioUsed, setDailyAudioUsed] = useState(0);
  const [narrationsRemaining, setNarrationsRemaining] = useState(0);
  const [chatsRemaining, setChatsRemaining] = useState(0);
  const [lastResetDate, setLastResetDate] = useState(null);
  const [showTreasure, setShowTreasure] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showCodex, setShowCodex] = useState(false);
  const [showHall, setShowHall] = useState(false);
  const [showNavMenu, setShowNavMenu] = useState(false);
  const [paymentReturn, setPaymentReturn] = useState({
    visible: false,
    status: "",
    txRef: "",
    transactionId: "",
    code: "",
    tier: "",
    loading: false,
    error: "",
    redeeming: false,
    preview: false
  });
  const [essenceLoading, setEssenceLoading] = useState(false);
  const [ascensionTier, setAscensionTier] = useState(null);
  const [collectedGu, setCollectedGu] = useState([]);
  const [guDiscoveryToast, setGuDiscoveryToast] = useState(null);
  const [awardedGu, setAwardedGu] = useState(null);
  const ascensionTimerRef = React.useRef(null);
  const [backendMode, setBackendMode] = useState('local'); // 'api' | 'local'
  const utteranceRef = useRef(null);
  const sentenceIndexRef = useRef(0);
  const sentencesRef = useRef([]);
  const audioSegmentsRef = useRef([]);
  const playbackActiveRef = useRef(false);
  const pausedRef = useRef(false);
  const audioContextRef = useRef(null);
  const currentSourceRef = useRef(null);
  const ttsBlobCacheRef = useRef(new Map());
  const chainIdRef = useRef(0);
  const aiRef    = useRef(null);
  const customRef = useRef(null);
  const topRef   = useRef(null);
  const paymentLookupTimerRef = useRef(null);
  const pendingTreasureAfterLoginRef = useRef(false);
  const readingSettingsScrollYRef = useRef(0);
  const autoContinueAudioRef = useRef(false);
  const pendingResumeChapterRef = useRef(null);
  const progressSyncTimerRef = useRef(null);
  const codexProgressRef = useRef({});
  const chapterReadStartRef = useRef(0);

  // ── Cultivation billing / essence helpers ────────────────────────────
  const DAILY_CHAT_LIMIT = 3;
  const DAILY_AUDIO_LIMIT = 2;
  const GU_MASTER_NARRATIONS = 42;
  const GU_MASTER_CHATS = 100;
  const GU_IMMORTAL_NARRATIONS = 500;

  function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function generateDeviceId() {
    return 'd-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36);
  }

  function createEmptyProgress() {
    return {
      lastChapterNum: "",
      lastChapterTitle: "",
      lastOpenedAt: "",
      chaptersRead: [],
      positions: {}
    };
  }

  function cancelPaymentLookup() {
    if (paymentLookupTimerRef.current) {
      clearTimeout(paymentLookupTimerRef.current);
      paymentLookupTimerRef.current = null;
    }
  }

  function clearPaymentParamsFromUrl() {
    try {
      const url = new URL(window.location.href);
      ["status", "tx_ref", "transaction_id", "txRef", "transactionId"].forEach(k => {
        url.searchParams.delete(k);
      });
      const next = url.pathname + (url.search ? url.search : (url.searchParams.toString() ? `?${url.searchParams.toString()}` : "")) + url.hash;
      window.history.replaceState(window.history.state, "", next);
    } catch (_) {}
  }

  async function lookupPaymentCode(txRef, status = "successful", transactionId = "", attempt = 0) {
    cancelPaymentLookup();

    if (!txRef) {
      setPaymentReturn({
        visible: true,
        status,
        txRef: "",
        transactionId,
        code: "",
        tier: "",
        loading: false,
        error: "Missing transaction reference.",
        redeeming: false,
        preview: false
      });
      return;
    }

    setPaymentReturn(prev => ({
      ...prev,
      visible: true,
      status,
      txRef,
      transactionId,
      loading: true,
      error: "",
      code: attempt === 0 ? "" : prev.code,
      tier: attempt === 0 ? "" : prev.tier,
      redeeming: false,
      preview: false
    }));

    try {
      const res = await fetch(`/api/get-code?reference=${encodeURIComponent(txRef)}`);
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.code) {
        setPaymentReturn(prev => ({
          ...prev,
          visible: true,
          status,
          txRef,
          transactionId,
          code: data.code,
          tier: data.tier || "",
          loading: false,
          error: "",
          redeeming: false,
          preview: false
        }));
        return;
      }

      if (res.status === 404 && attempt < 14) {
        paymentLookupTimerRef.current = setTimeout(() => {
          lookupPaymentCode(txRef, status, transactionId, attempt + 1);
        }, 2500);
        return;
      }

      setPaymentReturn(prev => ({
        ...prev,
        visible: true,
        status,
        txRef,
        transactionId,
        loading: false,
        error: data.error || "The Realm Token is not ready yet. Try again in a few seconds.",
        redeeming: false,
        preview: false
      }));
    } catch (err) {
      setPaymentReturn(prev => ({
        ...prev,
        visible: true,
        status,
        txRef,
        transactionId,
        loading: false,
        error: "Could not check for your code right now. Try again shortly.",
        redeeming: false,
        preview: false
      }));
    }
  }

  async function redeemRecoveredCode() {
    if (!paymentReturn.code || !deviceId) return;

    setPaymentReturn(prev => ({ ...prev, redeeming: true, error: "" }));

    try {
      const authHeaders = await getAuthHeaders();

      const res = await fetch("/api/redeem-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify({ deviceId, code: paymentReturn.code.trim().toLowerCase() })
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not redeem code.");
      }

      clearPaymentParamsFromUrl();
      setPaymentReturn({
        visible: false,
        status: "",
        txRef: "",
        transactionId: "",
        code: "",
        tier: "",
        loading: false,
        error: "",
        redeeming: false,
        preview: false
      });
      unlockAudio(data.tier);
    } catch (err) {
      setPaymentReturn(prev => ({
        ...prev,
        redeeming: false,
        error: err.message || "Could not redeem code."
      }));
    }
  }

  function closePaymentReturn() {
    cancelPaymentLookup();
    clearPaymentParamsFromUrl();
    setPaymentReturn({
      visible: false,
      status: "",
      txRef: "",
      transactionId: "",
      code: "",
      tier: "",
      loading: false,
      error: "",
      redeeming: false,
      preview: false
    });
  }

  function previewPaymentRecovery(mode = "ready") {
    cancelPaymentLookup();

    if (mode === "failed") {
      setPaymentReturn({
        visible: true,
        status: "failed",
        txRef: "debug-flw-failed-001",
        transactionId: "debug-failed",
        code: "",
        tier: "",
        loading: false,
        error: "",
        redeeming: false,
        preview: true
      });
      return;
    }

    if (mode === "pending") {
      setPaymentReturn({
        visible: true,
        status: "successful",
        txRef: "debug-flw-pending-001",
        transactionId: "debug-pending",
        code: "",
        tier: "gu_master",
        loading: true,
        error: "",
        redeeming: false,
        preview: true
      });
      return;
    }

    setPaymentReturn({
      visible: true,
      status: "successful",
      txRef: "debug-flw-ready-001",
      transactionId: "debug-ready",
      code: "fateweaver-ab12cd",
      tier: "gu_immortal",
      loading: false,
      error: "",
      redeeming: false,
      preview: true
    });
  }

  // Load local state and deviceId on mount, then sync with backend
  useEffect(() => {
    let id;
    try {
      id = localStorage.getItem("renzu_device_id");
      if (!id) {
        id = generateDeviceId();
        localStorage.setItem("renzu_device_id", id);
      }
      setDeviceId(id);
    } catch (_) {
      id = generateDeviceId();
      setDeviceId(id);
    }

    try {
      const saved = localStorage.getItem("renzu_essence");
      if (saved) {
        const data = JSON.parse(saved);
        const today = getTodayKey();
        if (data.lastResetDate === today) {
          setDailyChatUsed(data.dailyChatUsed || 0);
          setDailyAudioUsed(data.dailyAudioUsed || 0);
        } else {
          setDailyChatUsed(0);
          setDailyAudioUsed(0);
        }
        setTier(data.tier || "mortal");
        setNarrationsRemaining(data.narrationsRemaining || 0);
        setChatsRemaining(data.chatsRemaining || 0);
        setUserEmail(data.userEmail || "");
        setUserName(data.userName || "");
        setAccountMode(data.accountMode || "device");
        setLastResetDate(today);
      }
    } catch (_) {}

    try {
      const savedProgress = localStorage.getItem("renzu_progress");
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        setReadingProgress({
          lastChapterNum: parsed.lastChapterNum || "",
          lastChapterTitle: parsed.lastChapterTitle || "",
          lastOpenedAt: parsed.lastOpenedAt || "",
          chaptersRead: Array.isArray(parsed.chaptersRead) ? parsed.chaptersRead : []
        });
      }
    } catch (_) {}

    syncWithBackend(id);
  }, []);

  useEffect(() => {
    if (!deviceId) return;

    const params = new URLSearchParams(window.location.search || "");
    const debugPayment = params.get("debug_payment") || params.get("debugPayment") || "";
    const txRef = params.get("tx_ref") || params.get("txRef") || "";
    const status = params.get("status") || "";
    const transactionId = params.get("transaction_id") || params.get("transactionId") || "";

    if (debugPayment) {
      previewPaymentRecovery(debugPayment);
      return () => cancelPaymentLookup();
    }

    if (!txRef && !status) return;

    if (status && status !== "successful") {
      setPaymentReturn({
        visible: true,
        status,
        txRef,
        transactionId,
        code: "",
        tier: "",
        loading: false,
        error: "",
        redeeming: false,
        preview: false
      });
      return;
    }

    lookupPaymentCode(txRef, status || "successful", transactionId, 0);

    return () => cancelPaymentLookup();
  }, [deviceId]);

  useEffect(() => {
    setShowNavMenu(false);
  }, [selected, showProfile, showCodex]);

  useEffect(() => {
    function closeMenuOnScroll() {
      setShowNavMenu(false);
    }

    window.addEventListener("scroll", closeMenuOnScroll, true);
    return () => window.removeEventListener("scroll", closeMenuOnScroll, true);
  }, []);

  useEffect(() => {
    function onBeforeInstallPrompt(e) {
      e.preventDefault();
      window.__renzuInstallPrompt = e;
    }

    function onInstalled() {
      window.__renzuInstallPrompt = null;
    }

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function installApp() {
    const prompt = window.__renzuInstallPrompt;

    if (prompt && typeof prompt.prompt === "function") {
      try {
        prompt.prompt();
        await prompt.userChoice;
        window.__renzuInstallPrompt = null;
        return;
      } catch (_) {}
    }

    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent || "");
    const message = isIOS
      ? "To install: open this site in Safari, tap Share, then Add to Home Screen."
      : "To install: open your browser menu and choose Add to Home screen / Install app.";

    alert(message);
  }

  async function getAuthHeaders() {
    try {
      const token = await _optionalChain([window, 'access', _63 => _63.RenZuAuth, 'optionalAccess', _64 => _64.getAccessToken, 'optionalCall', _65 => _65()]);

      if (token) {
        return { Authorization: `Bearer ${token}` };
      }
    } catch (_) {}

    return {};
  }

  function getChapterReadPercent() {
    const el = chapterCanvasRef.current;
    if (!el || typeof window === "undefined") return 0;

    const rect = el.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight * 0.55);
    const seen = Math.min(total, Math.max(0, window.innerHeight * 0.72 - rect.top));
    return Math.max(0, Math.min(100, Math.round((seen / total) * 100)));
  }

  function scrollToChapterPercent(chapterNum, behavior = "smooth") {
    const percent = _optionalChain([readingProgress, 'optionalAccess', _66 => _66.positions, 'optionalAccess', _67 => _67[chapterNum], 'optionalAccess', _68 => _68.scrollPercent]) || 0;
    const el = chapterCanvasRef.current;

    if (!el || !percent) return false;

    const rect = el.getBoundingClientRect();
    const pageTop = window.scrollY + rect.top;
    const total = Math.max(1, rect.height - window.innerHeight * 0.55);
    const target = pageTop + (total * percent / 100) - window.innerHeight * 0.18;

    window.scrollTo({ top: Math.max(0, target), behavior });
    return true;
  }

  async function syncReadingProgressToBackend(chapterNum, chapterTitle, scrollPercent, completed = false) {
    try {
      const authHeaders = await getAuthHeaders();
      if (!authHeaders.Authorization) return;

      await fetch("/api/reading-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders },
        body: JSON.stringify({ chapterNum, chapterTitle, scrollPercent, completed })
      });
    } catch (_) {}
  }

  async function loadReadingProgressFromBackend() {
    try {
      const authHeaders = await getAuthHeaders();
      if (!authHeaders.Authorization) return;

      const res = await fetch("/api/reading-progress", { headers: { ...authHeaders } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.progress)) return;

      setReadingProgress(prev => {
        const next = { ...createEmptyProgress(), ...(prev || {}) };
        const positions = { ...(next.positions || {}) };
        const readSet = new Set(Array.isArray(next.chaptersRead) ? next.chaptersRead : []);

        data.progress.forEach(row => {
          if (!row.chapterNum) return;
          positions[row.chapterNum] = {
            scrollPercent: row.scrollPercent || 0,
            updatedAt: row.updatedAt,
            completed: !!row.completed,
            chapterTitle: row.chapterTitle || ""
          };
          readSet.add(row.chapterNum);
        });

        const latest = data.progress[0];
        if (_optionalChain([latest, 'optionalAccess', _69 => _69.chapterNum])) {
          next.lastChapterNum = latest.chapterNum;
          next.lastChapterTitle = latest.chapterTitle || next.lastChapterTitle;
          next.lastOpenedAt = latest.updatedAt || next.lastOpenedAt;
        }

        return {
          ...next,
          positions,
          chaptersRead: Array.from(readSet)
        };
      });
    } catch (_) {}
  }

  async function syncCollectionToBackend(nextCollection) {
    try {
      const authHeaders = await getAuthHeaders();
      if (!authHeaders.Authorization) return;

      const res = await fetch("/api/collection", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders },
        body: JSON.stringify({ collectedGu: nextCollection })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && Array.isArray(data.collectedGu)) {
        setCollectedGu(prev => mergeGuCollections(prev, data.collectedGu));
      }
    } catch (err) {
      console.warn("Codex sync failed", err);
    }
  }

  function showGuDiscoveryToast(payload, mode = "discover") {
    const items = Array.isArray(payload) ? payload : [payload].filter(Boolean);
    if (items.length === 0) return;
    const first = items[0];
    setGuDiscoveryToast({
      first,
      count: items.length,
      mode,
      createdAt: Date.now()
    });
    setTimeout(() => setGuDiscoveryToast(null), mode === "trace" ? 2200 : 3000);
  }

  function discoverGuByIds(ids, source = "reading") {
    const uniqueIds = Array.from(new Set((ids || []).filter(Boolean)));
    if (uniqueIds.length === 0) return;

    const userRank = realmRank(tier);
    const refined = [];
    const traced = [];

    uniqueIds.forEach(id => {
      const base = GU_BY_ID[id];
      if (!base || base.tier === "hold") return;
      if (guRequiredRank(base) <= userRank) refined.push(id);
      else traced.push(base);
    });

    if (traced.length) {
      showGuDiscoveryToast(traced, "trace");
      setCollectedGu(prev => {
        const additions = traced
          .filter(base => codexStatus((prev || []).find(g => g.id === base.id)) !== "refined")
          .map(base => ({
            ...base,
            status: "trace",
            tracedAt: Date.now(),
            source,
            requiredRealm: requiredRealmLabel(base)
          }));
        if (additions.length === 0) return prev;
        const next = mergeGuCollections(prev, additions);
        syncCollectionToBackend(next);
        return next;
      });
    }

    if (!refined.length) return;

    setCollectedGu(prev => {
      const owned = new Map((prev || []).map(g => [g.id, g]));
      const newlyRefined = [];

      refined.forEach(id => {
        const base = GU_BY_ID[id];
        if (!base) return;
        const existing = owned.get(id);
        if (codexStatus(existing) === "refined") return;
        newlyRefined.push({
          ...base,
          ...(existing || {}),
          status: "refined",
          refinement: 100,
          discoveredAt: _optionalChain([existing, 'optionalAccess', _70 => _70.discoveredAt]) || _optionalChain([existing, 'optionalAccess', _71 => _71.tracedAt]) || Date.now(),
          refinedAt: Date.now(),
          source
        });
      });

      if (newlyRefined.length === 0) return prev;

      const next = mergeGuCollections(prev, newlyRefined);
      showGuDiscoveryToast(newlyRefined, "discover");
      syncCollectionToBackend(next);
      return next;
    });
  }

  function traceGuForChapter(chapter) {
    if (!chapter) return;
    const ids = CHAPTER_GU_UNLOCKS[chapter.num] || [];
    if (!ids.length) return;
    const preview = ids.map(id => GU_BY_ID[id]).filter(Boolean).slice(0, 2);
    if (preview.length) showGuDiscoveryToast(preview, "trace");
  }

  function discoverGuForChapter(chapter) {
    if (!chapter) return;
    const ids = CHAPTER_GU_UNLOCKS[chapter.num] || [];
    if (ids.length) discoverGuByIds(ids, `Part ${chapter.num}`);
  }

  async function loadBookmarks() {
    try {
      const authHeaders = await getAuthHeaders();
      if (!authHeaders.Authorization) {
        setBookmarks([]);
        return;
      }

      const res = await fetch("/api/bookmarks", {
        headers: { ...authHeaders }
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && Array.isArray(data.bookmarks)) {
        setBookmarks(data.bookmarks);
      }
    } catch (_) {}
  }

  function chapterBookmarkFor(chapter) {
    if (!chapter) return null;
    return bookmarks.find(b => b.type === "chapter" && b.chapterNum === chapter.num) || null;
  }

  function sentenceBookmarkFor(chapter, sentenceIdx) {
    if (!chapter) return null;
    return bookmarks.find(b => b.type === "sentence" && b.chapterNum === chapter.num && Number(b.sentenceIdx) === Number(sentenceIdx)) || null;
  }

  async function deleteBookmark(id) {
    if (!id) return;
    setBookmarkBusy(true);

    try {
      const authHeaders = await getAuthHeaders();

      const res = await fetch(`/api/bookmarks?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { ...authHeaders }
      });

      if (!res.ok) throw new Error("Could not delete bookmark.");

      setBookmarks(prev => prev.filter(b => b.id !== id));
    } catch (err) {
      console.error("deleteBookmark failed", err);
    } finally {
      setBookmarkBusy(false);
    }
  }

  async function saveBookmark(payload) {
    if (!requireLoginForSavedFeature()) {
      return null;
    }

    setBookmarkBusy(true);

    try {
      const authHeaders = await getAuthHeaders();

      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not save bookmark.");
      }

      if (data.bookmark) {
        setBookmarks(prev => {
          const exists = prev.some(b => b.id === data.bookmark.id);
          return exists ? prev : [data.bookmark, ...prev];
        });
      }

      return data.bookmark || null;
    } catch (err) {
      console.error("saveBookmark failed", err);
      return null;
    } finally {
      setBookmarkBusy(false);
    }
  }

  async function toggleChapterBookmark(chapter) {
    if (!chapter) return;
    if (!requireLoginForSavedFeature()) return;

    const existing = chapterBookmarkFor(chapter);

    if (existing) {
      await deleteBookmark(existing.id);
      return;
    }

    await saveBookmark({
      type: "chapter",
      chapterNum: chapter.num,
      chapterTitle: chapter.title,
      sentenceIdx: -1,
      text: ""
    });
  }

  async function bookmarkSentence(text, sentenceIdx) {
    if (!selected) return;
    if (!requireLoginForSavedFeature()) return;

    const existing = sentenceBookmarkFor(selected, sentenceIdx);

    if (existing) {
      setSelectionMenu(null);
      setTappedSentenceIdx(-1);
      return;
    }

    await saveBookmark({
      type: "sentence",
      chapterNum: selected.num,
      chapterTitle: selected.title,
      sentenceIdx,
      text
    });
    discoverGuByIds(["memory"], "Bookmark");

    setSelectionMenu(null);
    setTappedSentenceIdx(-1);
  }

  async function loadAnnotations() {
    try {
      const authHeaders = await getAuthHeaders();
      if (!authHeaders.Authorization) {
        setAnnotations([]);
        return;
      }

      const [hRes, nRes] = await Promise.all([
        fetch("/api/highlights", { headers: { ...authHeaders } }),
        fetch("/api/notes", { headers: { ...authHeaders } })
      ]);

      if (hRes.ok && nRes.ok) {
        const hData = await hRes.json().catch(() => ({}));
        const nData = await nRes.json().catch(() => ({}));
        const combined = [
          ...(hData.highlights || []),
          ...(nData.notes || [])
        ];
        setAnnotations(combined);
      }
    } catch (_) {}
  }

  function annotationFor(type, chapter, sentenceIdx) {
    if (!chapter) return null;
    return annotations.find(a => a.type === type && a.chapterNum === chapter.num && Number(a.sentenceIdx) === Number(sentenceIdx)) || null;
  }

  function highlightFor(chapter, sentenceIdx) {
    return annotationFor("highlight", chapter, sentenceIdx);
  }

  function noteFor(chapter, sentenceIdx) {
    return annotationFor("note", chapter, sentenceIdx);
  }

  async function saveAnnotation(payload) {
    if (!requireLoginForSavedFeature()) {
      return null;
    }

    setAnnotationBusy(true);

    try {
      const authHeaders = await getAuthHeaders();
      const endpoint = payload.type === "note" ? "/api/notes" : "/api/highlights";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...authHeaders },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || "Could not save.");

      const savedItem = data.highlight || data.note || data.annotation;

      if (savedItem) {
        setAnnotations(prev => {
          const without = prev.filter(a => a.id !== savedItem.id && !(a.type === savedItem.type && a.chapterNum === savedItem.chapterNum && Number(a.sentenceIdx) === Number(savedItem.sentenceIdx)));
          return [savedItem, ...without];
        });
      }

      return savedItem || null;
    } catch (err) {
      console.error("saveAnnotation failed", err);
      return null;
    } finally {
      setAnnotationBusy(false);
    }
  }

  async function deleteAnnotation(id) {
    if (!id) return;
    setAnnotationBusy(true);
    try {
      const authHeaders = await getAuthHeaders();
      const item = annotations.find(a => a.id === id);
      const endpoint = item && item.type === "note" ? `/api/notes?id=${encodeURIComponent(id)}` : `/api/highlights?id=${encodeURIComponent(id)}`;

      const res = await fetch(endpoint, { method: "DELETE", headers: { ...authHeaders } });
      if (!res.ok) throw new Error("Could not remove.");
      setAnnotations(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error("deleteAnnotation failed", err);
    } finally {
      setAnnotationBusy(false);
    }
  }

  async function toggleHighlight(text, sentenceIdx) {
    if (!selected) return;
    if (!requireLoginForSavedFeature()) return;
    const existing = highlightFor(selected, sentenceIdx);
    if (existing) {
      await deleteAnnotation(existing.id);
    } else {
      await saveAnnotation({ type: "highlight", chapterNum: selected.num, chapterTitle: selected.title, sentenceIdx, text, color: "gold" });
      discoverGuByIds(["insight"], "Highlight");
    }
    setSelectionMenu(null);
    setTappedSentenceIdx(-1);
  }

  function addNote(text, sentenceIdx) {
    if (!selected) return;
    if (!requireLoginForSavedFeature()) return;

    const existing = noteFor(selected, sentenceIdx);
    setNoteEditor({
      text,
      sentenceIdx,
      existing: existing || null,
      note: _optionalChain([existing, 'optionalAccess', _72 => _72.note]) || ""
    });
    setSelectionMenu(null);
    setTappedSentenceIdx(sentenceIdx);
  }

  async function saveNoteFromEditor(noteText) {
    if (!selected || !noteEditor) return;

    const clean = String(noteText || "").trim();

    if (!clean && noteEditor.existing) {
      await deleteAnnotation(noteEditor.existing.id);
      setNoteEditor(null);
      setTappedSentenceIdx(-1);
      return;
    }

    if (!clean) {
      setNoteEditor(null);
      setTappedSentenceIdx(-1);
      return;
    }

    await saveAnnotation({
      type: "note",
      chapterNum: selected.num,
      chapterTitle: selected.title,
      sentenceIdx: noteEditor.sentenceIdx,
      text: noteEditor.text,
      note: clean,
      color: "gold"
    });
    discoverGuByIds(["cognition", "meaning"], "Note");

    setNoteEditor(null);
    setTappedSentenceIdx(-1);
  }

  async function deleteNoteFromEditor() {
    if (_optionalChain([noteEditor, 'optionalAccess', _73 => _73.existing, 'optionalAccess', _74 => _74.id])) {
      await deleteAnnotation(noteEditor.existing.id);
    }

    setNoteEditor(null);
    setTappedSentenceIdx(-1);
  }

  async function shareQuote(text) {
    const shareText = `${text}

— The Legends of Ren Zu`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "The Legends of Ren Zu", text: shareText, url: window.location.href });
      } else {
        await _optionalChain([navigator, 'access', _75 => _75.clipboard, 'optionalAccess', _76 => _76.writeText, 'call', _77 => _77(shareText + "\n" + window.location.href)]);
      }
    } catch (_) {}
    setSelectionMenu(null);
    setTappedSentenceIdx(-1);
  }

  function openBookmark(bookmark) {
    const chapter = TAGGED.find(c => c.num === bookmark.chapterNum);
    if (!chapter) return;

    setShowBookmarks(false);
    select(chapter);

    if (bookmark.type === "sentence" && Number(bookmark.sentenceIdx) >= 0) {
      setTimeout(() => {
        setTappedSentenceIdx(Number(bookmark.sentenceIdx));
        setSelectionMenu({
          text: bookmark.text || "",
          sentenceIdx: Number(bookmark.sentenceIdx),
          x: Math.min(window.innerWidth - 24, Math.max(24, window.innerWidth * 0.5)),
          y: Math.min(window.innerHeight - 140, Math.max(100, window.innerHeight * 0.35))
        });
        menuShownAtRef.current = Date.now();
      }, 260);
    }
  }

  function openAnnotation(annotation) {
    const chapter = TAGGED.find(c => c.num === annotation.chapterNum);
    if (!chapter) return;

    setShowAnnotations(false);
    select(chapter);

    if (Number(annotation.sentenceIdx) >= 0) {
      setTimeout(() => {
        setTappedSentenceIdx(Number(annotation.sentenceIdx));
        setSelectionMenu({
          text: annotation.text || "",
          sentenceIdx: Number(annotation.sentenceIdx),
          x: Math.min(window.innerWidth - 24, Math.max(24, window.innerWidth * 0.5)),
          y: Math.min(window.innerHeight - 140, Math.max(100, window.innerHeight * 0.35))
        });
        menuShownAtRef.current = Date.now();
      }, 260);
    }
  }

  async function syncWithBackend(id) {
    if (!id) return;

    try {
      const authHeaders = await getAuthHeaders();

      const res = await fetch(`/api/me?deviceId=${encodeURIComponent(id)}`, {
        headers: {
          ...authHeaders
        }
      });

      if (!res.ok) throw new Error("Backend unavailable");

      const data = await res.json();

      setTier(data.tier || "mortal");
      setDailyChatUsed(data.dailyChatUsed || 0);
      setDailyAudioUsed(data.dailyAudioUsed || 0);
      setNarrationsRemaining(data.narrationsRemaining || 0);
      setChatsRemaining(data.chatsRemaining || 0);
      setUserEmail(data.userEmail || "");
      setUserName(data.userName || "");
      setAccountMode(data.accountMode || "device");

      if (data.avatarChoice) {
        try { localStorage.setItem("renzu_avatar_choice", data.avatarChoice); } catch(_) {}
      }

      if (Array.isArray(data.collectedGu)) {
        setCollectedGu(prev => {
          const merged = mergeGuCollections(data.collectedGu, prev);
          if (merged.length > data.collectedGu.length) {
            syncCollectionToBackend(merged);
          }
          return merged;
        });
      }

      setBackendMode("api");
    } catch (err) {
      setBackendMode("local");
    }
  }

  // When the email account changes, reload realm/essence from the account profile.
  useEffect(() => {
    function onAuthChange(e) {
      if (deviceId) syncWithBackend(deviceId);
      loadBookmarks();
      loadAnnotations();
      loadReadingProgressFromBackend();

      if (_optionalChain([e, 'optionalAccess', _78 => _78.detail, 'optionalAccess', _79 => _79.user]) && pendingTreasureAfterLoginRef.current) {
        pendingTreasureAfterLoginRef.current = false;
        setTimeout(() => setShowTreasure(true), 160);
      }
    }

    function onOpenProfile() {
      setShowProfile(true);
    }

    window.addEventListener("renzu-auth-change", onAuthChange);
    window.addEventListener("renzu-open-profile", onOpenProfile);

    return () => {
      window.removeEventListener("renzu-auth-change", onAuthChange);
      window.removeEventListener("renzu-open-profile", onOpenProfile);
    };
  }, [deviceId]);

  useEffect(() => {
    const t = setTimeout(() => { loadBookmarks(); loadAnnotations(); loadReadingProgressFromBackend(); }, 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search || "");
      if (params.has("profilePreview") || (window.location.hash || "").includes("profile-preview")) {
        setShowProfile(true);
      }
    } catch (_) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("renzu_essence", JSON.stringify({
        tier,
        dailyChatUsed,
        dailyAudioUsed,
        narrationsRemaining,
        chatsRemaining,
        userEmail,
        userName,
        accountMode,
        lastResetDate: getTodayKey(),
      }));
    } catch (_) {}
  }, [tier, dailyChatUsed, dailyAudioUsed, narrationsRemaining, chatsRemaining, userEmail, userName, accountMode]);

  useEffect(() => {
    try {
      localStorage.setItem("renzu_progress", JSON.stringify(readingProgress));
    } catch (_) {}
  }, [readingProgress]);

  // Load Gu Worm collection from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("renzu_collection");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCollectedGu(parsed);
      }
    } catch (_) {}
  }, []);

  // Persist Gu collection on change
  useEffect(() => {
    try {
      localStorage.setItem("renzu_collection", JSON.stringify(collectedGu));
    } catch (_) {}
  }, [collectedGu]);

  useEffect(() => {
    try {
      localStorage.setItem("renzu_reader_settings", JSON.stringify(readerSettings));
    } catch (_) {}
  }, [readerSettings]);

  function updateReaderSetting(key, value) {
    setReaderSettings(prev => ({ ...prev, [key]: value }));
  }

  function resetReaderSettings() {
    setReaderSettings({
      fontSize: 15,
      lineHeight: 2.05,
      textWidth: "comfort",
      paragraphSpacing: "comfort",
      justify: false
    });
  }

  function resetDailyIfNeeded() {
    const today = getTodayKey();
    if (lastResetDate !== today) {
      setDailyChatUsed(0);
      setDailyAudioUsed(0);
      setLastResetDate(today);
    }
  }

  function getTierName(displayTier = tier) {
    switch (displayTier) {
      case "venerable":
        return "Supreme Venerable";
      case "gu_immortal":
        return "Gu Immortal";
      case "gu_master":
        return "Gu Master";
      default:
        return "Mortal";
    }
  }

  function getTierIcon(displayTier = tier) {
    switch (displayTier) {
      case "venerable": return "尊";
      case "gu_immortal": return "仙";
      case "gu_master": return "蛊";
      default: return "凡";
    }
  }

  function getTierGlowStyle(displayTier = tier) {
    switch (displayTier) {
      case "venerable":
        return {
          borderColor: D ? "rgba(255, 211, 106, 0.55)" : S ? "rgba(180, 130, 40, 0.6)" : "rgba(216, 163, 77, 0.5)",
          boxShadow: D 
            ? "0 0 18px rgba(255, 211, 106, 0.38), inset 0 1px 0 rgba(255,255,255,0.08)" 
            : "0 0 15px rgba(216, 163, 77, 0.35), inset 0 1px 0 rgba(255,255,255,0.65)",
          color: D ? "#fff3c8" : S ? "#2a1502" : "#0d0c09"
        };
      case "gu_immortal":
        return {
          borderColor: D ? "rgba(98, 232, 255, 0.55)" : S ? "rgba(40, 150, 180, 0.6)" : "rgba(60, 180, 210, 0.5)",
          boxShadow: D 
            ? "0 0 18px rgba(98, 232, 255, 0.38), inset 0 1px 0 rgba(255,255,255,0.08)" 
            : "0 0 15px rgba(98, 232, 255, 0.35), inset 0 1px 0 rgba(255,255,255,0.65)",
          color: D ? "#e0f9ff" : S ? "#052230" : "#012030"
        };
      case "gu_master":
        return {
          borderColor: D ? "rgba(216, 110, 40, 0.55)" : S ? "rgba(139, 94, 26, 0.6)" : "rgba(190, 100, 30, 0.5)",
          boxShadow: D 
            ? "0 0 15px rgba(216, 110, 40, 0.35), inset 0 1px 0 rgba(255,255,255,0.08)" 
            : "0 0 12px rgba(216, 110, 40, 0.30), inset 0 1px 0 rgba(255,255,255,0.65)",
        };
      default:
        return {};
    }
  }

  function getProfilePreviewTier() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      const raw = (params.get("profilePreview") || params.get("profileTier") || "").toLowerCase().trim();
      if (["mortal", "gu_master", "gu_immortal", "venerable"].includes(raw)) return raw;
      if ((window.location.hash || "").includes("profile-preview-venerable")) return "venerable";
      if ((window.location.hash || "").includes("profile-preview-immortal")) return "gu_immortal";
      if ((window.location.hash || "").includes("profile-preview-master")) return "gu_master";
      if ((window.location.hash || "").includes("profile-preview")) return "venerable";
    } catch (_) {}
    return "";
  }

  function isProfilePreviewComplete() {
    try {
      const params = new URLSearchParams(window.location.search || "");
      return params.get("profileComplete") === "1" || params.get("codexComplete") === "1" || (window.location.hash || "").includes("myriad");
    } catch (_) {
      return false;
    }
  }

  function getVoiceDisplayName(v = voice) {
    switch (v) {
      case "en-US-Studio-O": return "Aurelia";
      case "en-US-Studio-M": return "Marcus";
      case "en-GB-Studio-B": return "Edmund";
      case "en-GB-Studio-C": return "Rowena";
      default: return "Narrator";
    }
  }

  function openGateOfFate() {
    try {
      if (_optionalChain([window, 'access', _80 => _80.RenZuAuth, 'optionalAccess', _81 => _81.openGate])) {
        window.RenZuAuth.openGate();
        return;
      }

      _optionalChain([document, 'access', _82 => _82.getElementById, 'call', _83 => _83("rz-auth-open"), 'optionalAccess', _84 => _84.click, 'call', _85 => _85()]);
    } catch (_) {}
  }

  function isSoulBound() {
    try {
      return !!_optionalChain([window, 'access', _86 => _86.RenZuAuth, 'optionalAccess', _87 => _87.getUser, 'optionalCall', _88 => _88()]);
    } catch (_) {
      return false;
    }
  }

  function requireSoulBound() {
    if (isSoulBound()) return true;

    openGateOfFate();
    return false;
  }

  function requireLoginForSavedFeature() {
    if (isSoulBound()) return true;

    setSelectionMenu(null);
    setTappedSentenceIdx(-1);
    setShowBookmarks(false);
    setShowAnnotations(false);
    setShowSavedHub(false);

    setTimeout(() => openGateOfFate(), 40);
    return false;
  }

  async function openTreasureYellowHeaven() {
    const authHeaders = await getAuthHeaders();
    if (!authHeaders.Authorization) {
      pendingTreasureAfterLoginRef.current = true;
      openGateOfFate();
      return;
    }

    setShowTreasure(true);
  }

  async function deductEssence(type) {
    resetDailyIfNeeded();
    if (!deviceId) return false;
    if (tier === "venerable") return true;

    setEssenceLoading(true);

    // Try backend first
    if (backendMode === "api") {
      try {
        const authHeaders = await getAuthHeaders();

        const res = await fetch("/api/use-credit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...authHeaders
          },
          body: JSON.stringify({ deviceId, type }),
        });
        const data = await res.json();
        if (data.success) {
          if (data.narrationsRemaining !== undefined) setNarrationsRemaining(data.narrationsRemaining);
          if (data.chatsRemaining !== undefined) setChatsRemaining(data.chatsRemaining);
          if (data.dailyAudioUsed !== undefined) setDailyAudioUsed(data.dailyAudioUsed);
          if (data.dailyChatUsed !== undefined) setDailyChatUsed(data.dailyChatUsed);
          setEssenceLoading(false);
          return true;
        }
        if (res.status === 401 && data.loginRequired) {
          setEssenceLoading(false);
          openGateOfFate();
          return false;
        }
        if (res.status === 402) {
          setEssenceLoading(false);
          openTreasureYellowHeaven();
          return false;
        }
        throw new Error(data.error);
      } catch (err) {
        setBackendMode("local");
      }
    }

    // Local fallback
    if (tier === "venerable") {
      setEssenceLoading(false);
      return true;
    }
    if (tier === "gu_immortal") {
      if (type === "audio") {
        if (narrationsRemaining > 0) {
          setNarrationsRemaining(n => n - 1);
          setEssenceLoading(false);
          return true;
        }
      } else {
        setEssenceLoading(false);
        return true;
      }
    }
    if (tier === "gu_master") {
      if (type === "audio") {
        if (narrationsRemaining > 0) {
          setNarrationsRemaining(n => n - 1);
          setEssenceLoading(false);
          return true;
        }
      } else {
        if (chatsRemaining > 0) {
          setChatsRemaining(c => c - 1);
          setEssenceLoading(false);
          return true;
        }
      }
    }
    // Mortal
    if (type === "audio") {
      if (dailyAudioUsed < DAILY_AUDIO_LIMIT) {
        setDailyAudioUsed(c => c + 1);
        setEssenceLoading(false);
        return true;
      }
    } else {
      if (dailyChatUsed < DAILY_CHAT_LIMIT) {
        setDailyChatUsed(c => c + 1);
        setEssenceLoading(false);
        return true;
      }
    }
    setEssenceLoading(false);
    openTreasureYellowHeaven();
    return false;
  }

  function closeAscension() {
    if (ascensionTimerRef.current) clearTimeout(ascensionTimerRef.current);
    ascensionTimerRef.current = null;
    setAscensionTier(null);
    setAwardedGu(null);
  }

  function showAscension(tierName) {
    if (ascensionTimerRef.current) clearTimeout(ascensionTimerRef.current);
    setAscensionTier(tierName);
    // Short and calm: users can also dismiss immediately with Done.
    ascensionTimerRef.current = setTimeout(() => closeAscension(), 4200);
  }
  // Dev preview uses the same lightweight public unlock experience.

  // Preview-only sequence — runs the visual flow without touching real tier or Codex state.
  function previewUnlockSequence(tierName) {
    setAwardedGu(null);
    showAscension(tierName);
  }

  function unlockAudio(tierName, options = {}) {
    setTier(tierName);
    if (tierName === "gu_master") {
      setNarrationsRemaining(GU_MASTER_NARRATIONS);
      setChatsRemaining(GU_MASTER_CHATS);
    } else if (tierName === "gu_immortal") {
      setNarrationsRemaining(GU_IMMORTAL_NARRATIONS);
      setChatsRemaining(999999);
    } else if (tierName === "venerable") {
      setNarrationsRemaining(999999);
      setChatsRemaining(999999);
    }
    setShowTreasure(false);
    syncWithBackend(deviceId);

    if (options.skipAnimation) {
      setAwardedGu(null);
      setAscensionTier(null);
      return;
    }

    // Tier ascension changes realm access only. Codex Gu are refined through reading, listening, and saved actions.
    setAwardedGu(null);
    showAscension(tierName);
  }

  async function saveProfile({ username, email, avatarChoice }) {
    setUserName(username || "");
    setUserEmail(email || "");

    if (backendMode === "api" && deviceId) {
      const authHeaders = await getAuthHeaders();

      const res = await fetch("/api/update-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...authHeaders
        },
        body: JSON.stringify({ deviceId, username: username || "", email: email || "", avatarChoice }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.success === false) {
        throw new Error(data.error || "Could not save profile.");
      }

      if (typeof data.userName === "string") setUserName(data.userName);
      if (typeof data.userEmail === "string") setUserEmail(data.userEmail);
      if (data.accountMode) setAccountMode(data.accountMode);
      if (data.avatarChoice) {
        try { localStorage.setItem("renzu_avatar_choice", data.avatarChoice); } catch(_) {}
      }

      // If Venerable Listing is already enabled, keep the Hall avatar in sync
      // when the profile avatar changes. This prevents having to toggle listing
      // off/on just to refresh the Hall entry.
      try {
        const hallOptedIn = localStorage.getItem("renzu_hall_opt_in") === "1";
        if (hallOptedIn && tier === "venerable" && authHeaders.Authorization) {
          const codexCountForHall = Array.isArray(collectedGu)
            ? collectedGu.filter(g => codexIsEffectivelyRefined(g, tier) && _optionalChain([GU_BY_ID, 'access', _89 => _89[g.id], 'optionalAccess', _90 => _90.tier]) !== "hold").length
            : 0;
          await fetch("/api/hall", {
            method: "POST",
            headers: { "Content-Type": "application/json", ...authHeaders },
            body: JSON.stringify({
              optIn: true,
              avatarChoice: avatarChoice || data.avatarChoice || "",
              codexCount: codexCountForHall,
              totalGu: GU_POOL_ORDERED.length,
              username: data.userName || username || ""
            })
          });
        }
      } catch (_) {}

      return data;
    }

    return {
      success: true,
      accountMode: "device",
      userName: username || "",
      userEmail: email || ""
    };
  }

  function bindProfileToEmail() {
    setShowProfile(false);
    setTimeout(() => {
      try {
        if (_optionalChain([window, 'access', _91 => _91.RenZuAuth, 'optionalAccess', _92 => _92.openGate])) {
          window.RenZuAuth.openGate();
        } else {
          _optionalChain([document, 'access', _93 => _93.getElementById, 'call', _94 => _94("rz-auth-open"), 'optionalAccess', _95 => _95.click, 'call', _96 => _96()]);
        }
      } catch (_) {}
    }, 60);
  }

  async function signOutProfileAccount() {
    try {
      await _optionalChain([window, 'access', _97 => _97.RenZuAuth, 'optionalAccess', _98 => _98.signOut, 'optionalCall', _99 => _99()]);
    } catch (_) {}
  }

  const essenceStatus = () => {
    if (essenceLoading) {
      return backendMode === "api"
        ? "Communing with heaven..."
        : "Sensing aperture...";
    }

    if (tier === "venerable") {
      return "Supreme Venerable — unlimited essence";
    }

    if (tier === "gu_immortal") {
      return `Gu Immortal — ${narrationsRemaining} narrations · unlimited chat`;
    }

    if (tier === "gu_master") {
      return `Gu Master — ${narrationsRemaining} narrations · ${chatsRemaining} chats`;
    }

    const today = getTodayKey();

    if (lastResetDate !== today) {
      return `Mortal — ${DAILY_AUDIO_LIMIT} narrations · ${DAILY_CHAT_LIMIT} chats today`;
    }

    return `Mortal — ${Math.max(0, DAILY_AUDIO_LIMIT - dailyAudioUsed)} narrations · ${Math.max(0, DAILY_CHAT_LIMIT - dailyChatUsed)} chats left`;
  };
  const filtered = TAGGED.filter(c => {
    const q = query.toLowerCase();
    return (!q || c.title.toLowerCase().includes(q) || c.body.toLowerCase().includes(q))
      && (theme === "all" || c.tags.includes(theme));
  });

  function cycleMode() {
    setTransitioning(true);
    setTimeout(() => {
      setMode(m => m === "light" ? "dark" : m === "dark" ? "scroll" : "light");
      setTransitioning(false);
    }, 300);
  }

  // ── Google Cloud TTS — Studio narrator voices ────────────────────────────────
  // Chains sentences for seamless narration with sentence-level highlighting.
  // Supports true pause/resume: pausing suspends the AudioContext and holds the
  // chain in a wait-loop; resuming just flips the flag so the same chain continues.
  // A chainIdRef ensures only one chain is ever active — switching voice, chapter,
  // or stopping increments the ID, making any running chain abandon itself.

  function stopAllAudio() {
    // Invalidate any running chain by bumping the chain ID
    chainIdRef.current += 1;
    playbackActiveRef.current = false;
    pausedRef.current = false;
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    if (currentSourceRef.current) {
      try { currentSourceRef.current.stop(); } catch (_) {}
      currentSourceRef.current = null;
    }
    sentencesRef.current = [];
    audioSegmentsRef.current = [];
    ttsBlobCacheRef.current.clear();
    sentenceIndexRef.current = 0;
    selectionPlaybackRef.current = false;
    setActiveSentenceIdx(-1);
    setActiveSentenceEndIdx(-1);
  }

  async function playAudioFromBlob(audioBlob, myChainId) {
    if (!audioBlob || audioBlob.size === 0) return true;
    // Abort if this chain is stale
    if (chainIdRef.current !== myChainId) return false;

    const arrayBuffer = await audioBlob.arrayBuffer();
    if (chainIdRef.current !== myChainId) return false;

    if (!audioContextRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) throw new Error("Web Audio API not supported");
      audioContextRef.current = new AudioContext();
    }
    const ctx = audioContextRef.current;
    if (ctx.state === "suspended") await ctx.resume();
    if (chainIdRef.current !== myChainId) return false;

    const decoded = await new Promise((resolve, reject) =>
      ctx.decodeAudioData(arrayBuffer, resolve, reject)
    );

    if (chainIdRef.current !== myChainId) return false;

    const source = ctx.createBufferSource();
    source.buffer = decoded;
    source.connect(ctx.destination);
    currentSourceRef.current = source;

    // Returns true if played to completion; false if stopped early (e.g. paused/stopped)
    return new Promise((resolve) => {
      source.onended = () => {
        // If we're currently paused, the source was stopped early by toggleAudio
        resolve(!pausedRef.current && chainIdRef.current === myChainId);
      };
      source.start(0);
    });
  }

  function getTtsCacheKey(idx) {
    return `${idx}|${voice}|${speechRateRef.current}`;
  }

  function fetchTtsBlob(idx, myChainId) {
    const segments = audioSegmentsRef.current;
    if (idx < 0 || idx >= segments.length) return null;
    if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return null;

    const key = getTtsCacheKey(idx);
    const cached = ttsBlobCacheRef.current.get(key);
    if (cached) return cached;

    const promise = fetch("/api/ai-chat-tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: segments[idx].text, voice, speakingRate: speechRateRef.current })
    }).then(async (ttsRes) => {
      if (!ttsRes.ok) {
        let errMsg = `TTS failed: ${ttsRes.status}`;
        try { const b = await ttsRes.json(); if (b.error) errMsg += ` — ${b.error}`; } catch (_) {}
        throw new Error(errMsg);
      }
      return ttsRes.blob();
    });

    ttsBlobCacheRef.current.set(key, promise);
    return promise;
  }

  function prefetchTts(idx, myChainId) {
    try { fetchTtsBlob(idx, myChainId); } catch (_) {}
  }

  async function runChain(myChainId) {
    while (true) {
      // Abort if chain was superseded
      if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return;

      const segments = audioSegmentsRef.current.length ? audioSegmentsRef.current : buildAudioSegments(sentencesRef.current);
      audioSegmentsRef.current = segments;
      const idx = sentenceIndexRef.current;

      if (idx >= segments.length) {
        setAudioPlaying(false);
        setAudioLoading(false);
        setAudioPaused(false);
        setActiveSentenceIdx(-1);
        setActiveSentenceEndIdx(-1);
        playbackActiveRef.current = false;
        const wasSelectionPlayback = selectionPlaybackRef.current;
        selectionPlaybackRef.current = false;
        if (wasSelectionPlayback) return;

        discoverGuForChapter(selected);
        discoverGuByIds(["sound"], "Narration");

        // Auto-continue into the next chapter when narration naturally reaches
        // the end. If there is no next chapter, simply stop.
        const currentIndex = selected ? TAGGED.findIndex(c => c.num === selected.num) : -1;
        const next = currentIndex >= 0 && currentIndex < TAGGED.length - 1 ? TAGGED[currentIndex + 1] : null;
        if (next) {
          autoContinueAudioRef.current = true;
          setTimeout(() => select(next), 180);
        }
        return;
      }

      const currentStartIdx = _nullishCoalesce(_optionalChain([segments, 'access', _100 => _100[idx], 'optionalAccess', _101 => _101.startIdx]), () => ( idx));
      setActiveSentenceIdx(currentStartIdx);
      setActiveSentenceEndIdx(_nullishCoalesce(_optionalChain([segments, 'access', _102 => _102[idx], 'optionalAccess', _103 => _103.endIdx]), () => ( currentStartIdx)));
      setTimeout(() => {
        try {
          _optionalChain([document, 'access', _104 => _104.querySelector, 'call', _105 => _105(`[data-sent-idx="${currentStartIdx}"]`), 'optionalAccess', _106 => _106.scrollIntoView, 'call', _107 => _107({ behavior: "smooth", block: "center" })]);
        } catch (_) {}
      }, 30);

      try {
        // Start fetching the next lines while this one is being prepared/played.
        // This removes most of the dead air between sentences.
        prefetchTts(idx + 1, myChainId);
        prefetchTts(idx + 2, myChainId);

        const audioBlob = await fetchTtsBlob(idx, myChainId);
        if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return;

        // Keep the queue warm. By the time the current audio ends, the next
        // blob is usually already waiting in memory.
        prefetchTts(idx + 1, myChainId);
        prefetchTts(idx + 2, myChainId);
        prefetchTts(idx + 3, myChainId);

        // Once a segment is ready to play, the control must become Pause and
        // the current sentence highlight must be visible even when narration
        // starts from the middle via “Read from here”.
        setAudioLoading(false);
        setAudioPlaying(true);
        setAudioPaused(false);

        // Wait while paused — audio blob is already fetched, we just hold here.
        // The AudioContext is suspended so nothing plays while we wait.
        while (pausedRef.current) {
          if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return;
          await new Promise(r => setTimeout(r, 80));
        }
        if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return;

        // Play the sentence. Returns true if it completed naturally, false if stopped mid-way.
        const completedNaturally = await playAudioFromBlob(audioBlob, myChainId);

        if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return;

        if (!completedNaturally) {
          // Paused mid-sentence — enter the wait-loop WITHOUT advancing the index.
          // When resumed, the loop will re-fetch and re-play the same sentence from the start.
          while (pausedRef.current) {
            if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return;
            await new Promise(r => setTimeout(r, 80));
          }
          if (chainIdRef.current !== myChainId || !playbackActiveRef.current) return;
          // Don't advance idx — loop back to re-fetch & play this sentence again
          continue;
        }

        sentenceIndexRef.current = idx + 1;
        // loop continues to next sentence
      } catch (err) {
        if (chainIdRef.current !== myChainId) return; // stale chain, silently exit
        console.error("TTS error:", err);
        setAudioError(true);
        setAudioStatus(err.message || "Audio playback failed");
        setAudioLoading(false);
        setAudioPlaying(false);
        setActiveSentenceIdx(-1);
        setActiveSentenceEndIdx(-1);
        playbackActiveRef.current = false;
        return;
      }
    }
  }

  // Split text into sentences
  function splitSentences(text, maxLen = 220) {
    const raw = text.replace(/\n+/g, " ");
    const parts = raw.match(/[^.!?…]+[.!?…]*["'»\s]*/g) || [raw];
    const out = [];
    let cur = "";
    for (const s of parts) {
      if (cur.length + s.length > maxLen && cur.length > 0) { out.push(cur.trim()); cur = ""; }
      cur += s;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }

  function buildAudioSegments(sentences, maxLen = 720) {
    const list = Array.isArray(sentences) ? sentences : [];
    const out = [];
    let cur = "";
    let startIdx = 0;

    for (let i = 0; i < list.length; i++) {
      const s = String(list[i] || "").trim();
      if (!s) continue;
      if (!cur) startIdx = i;

      if (cur && cur.length + s.length > maxLen) {
        out.push({ text: cur.trim(), startIdx, endIdx: i - 1 });
        cur = s;
        startIdx = i;
      } else {
        cur += (cur ? " " : "") + s;
      }
    }

    if (cur.trim()) out.push({ text: cur.trim(), startIdx, endIdx: list.length - 1 });
    return out.length ? out : list.map((s, i) => ({ text: s, startIdx: i, endIdx: i }));
  }

  // ── Long-press to select (Kindle/Moon+ Reader style) ──
  // Long press on any sentence highlights it and shows the action bar.
  // No event race with scroll — the timer is cancelled on any movement.
  const [tappedSentenceIdx, setTappedSentenceIdx] = useState(-1);
  const longPressTimerRef = useRef(null);
  const longPressActiveIdxRef = useRef(-1);
  const longPressMoved = useRef(false);
  const longPressStartPos = useRef({ x: 0, y: 0 });
  const tappedSentenceIdxRef = useRef(-1); // mirrors tappedSentenceIdx, read inside the timer closure
  const menuShownAtRef = useRef(0); // timestamp when the selection menu last appeared

const LONG_PRESS_MS = 350;
const LONG_PRESS_MOVE_THRESHOLD = 16; // px — ignore sub-pixel tremor, only cancel on real movement
  const MENU_DISMISS_GUARD_MS = 900; // ms — ignore dismiss events fired right after menu appears

  function cancelLongPress() {
    if (longPressTimerRef.current) { clearTimeout(longPressTimerRef.current); longPressTimerRef.current = null; }
  }

  function handleSentencePointerDown(sentenceIdx, sentenceText, e) {
    // Only primary pointer (finger / left-click)
    if (e.button !== undefined && e.button !== 0) {
      return;
    }
    e.preventDefault(); // Prevent native text selection / callout on long press
    longPressMoved.current = false;
    longPressActiveIdxRef.current = sentenceIdx;
    longPressStartPos.current = { x: e.clientX, y: e.clientY };
    cancelLongPress();
      longPressTimerRef.current = setTimeout(() => {
    longPressTimerRef.current = null;
    if (longPressMoved.current) { return; } // finger drifted — it was a scroll
    // Haptic feedback on supported devices
    if (navigator.vibrate) navigator.vibrate(32);
    setTappedSentenceIdx(sentenceIdx);
    setSelectionMenu({
      text: sentenceText,
      sentenceIdx,
      x: longPressStartPos.current.x,
      y: longPressStartPos.current.y
    });
    menuShownAtRef.current = Date.now();
  }, LONG_PRESS_MS);
  }

  function handleSentencePointerMove(e) {
    // Only treat as a scroll once the pointer has actually traveled past the
    // threshold — tiny sub-pixel jitter on mobile shouldn't kill the timer.
    const dx = e.clientX - longPressStartPos.current.x;
    const dy = e.clientY - longPressStartPos.current.y;
    if (dx * dx + dy * dy > LONG_PRESS_MOVE_THRESHOLD * LONG_PRESS_MOVE_THRESHOLD) {
      longPressMoved.current = true;
      cancelLongPress();
    }
  }

  function handleSentencePointerUp() {
    cancelLongPress();
  }

  // ── Dismiss on tap outside (not inside popup, not on a sentence span) ──
  const selectionMenuRef = useRef(null);
  useEffect(() => { tappedSentenceIdxRef.current = tappedSentenceIdx; }, [tappedSentenceIdx]);
  useEffect(() => {
    selectionMenuRef.current = selectionMenu;
  }, [selectionMenu]);

  useEffect(() => {
    function onDocPointerDown(e) {
      if (tappedSentenceIdxRef.current < 0 && !selectionMenuRef.current) return;
      // Guard: ignore dismiss events fired within MENU_DISMISS_GUARD_MS of the menu appearing.
      // This kills the Android finger-lift micro-movement that fires a spurious touchmove/pointerdown.
      if (Date.now() - menuShownAtRef.current < MENU_DISMISS_GUARD_MS) {
        return;
      }
      const popup = document.getElementById("sel-menu-popup");
      if (popup && popup.contains(e.target)) {
        return;
      }
      // Don't dismiss if pointerdown is on a sentence span (long-press handler will deal with it)
      let el = e.target;
      while (el) {
        if (el.dataset && "sentIdx" in el.dataset) { return; }
        el = el.parentElement;
      }
      setTappedSentenceIdx(-1);
      setSelectionMenu(null);
    }
    // Prevent Android's native long-press context menu from stealing the event
    function onContextMenu(e) {
      e.preventDefault();
    }
    document.addEventListener("pointerdown", onDocPointerDown, true);
    document.addEventListener("contextmenu", onContextMenu, { capture: true });
    return () => {
      document.removeEventListener("pointerdown", onDocPointerDown, true);
      document.removeEventListener("contextmenu", onContextMenu, { capture: true });
    };
  }, []);

  async function toggleAudio() {
    if (audioLoading) return;
    if (!selected) return;

    // If currently playing → pause (no essence cost)
    if (audioPlaying && !audioPaused) {
      pausedRef.current = true;
      setAudioPaused(true);
      setAudioPlaying(false);
      // Suspend context so audio output stops immediately
      if (audioContextRef.current) audioContextRef.current.suspend().catch(() => {});
      // Stop the current source so it doesn't keep buffering/playing after resume
      if (currentSourceRef.current) {
        try { currentSourceRef.current.stop(); } catch (_) {}
        currentSourceRef.current = null;
      }
      return;
    }

    // If paused → resume (no essence cost)
    if (audioPaused) {
      pausedRef.current = false;
      setAudioPaused(false);
      setAudioPlaying(true);
      // Resume context so subsequent sentences can play
      if (audioContextRef.current) audioContextRef.current.resume().catch(() => {});
      // Do NOT call runChain() here — the existing chain is still looping in its wait-loop
      return;
    }

    // Fresh start — deduct essence
    const hasEssence = await deductEssence("audio");
    if (!hasEssence) return;
    stopAllAudio();
    setSelectionMenu(null);
    setTappedSentenceIdx(-1);
    setAudioError(false);
    setAudioLoading(true);
    setAudioStatus("");
    setAudioPlaying(false);
    setAudioPaused(false);

    playbackActiveRef.current = true;
    const _sents = splitSentences(selected.body);
    sentencesRef.current = _sents;
    audioSegmentsRef.current = buildAudioSegments(_sents);
    sentenceIndexRef.current = 0;

    const myChainId = chainIdRef.current;
    runChain(myChainId).catch(err => {
      setAudioError(true); setAudioLoading(false);
    });
  }

  useEffect(() => {
    window.dispatchEvent(new CustomEvent("renzu-audio-state", {
      detail: {
        playing: audioPlaying,
        paused: audioPaused,
        loading: audioLoading
      }
    }));
  }, [audioPlaying, audioPaused, audioLoading]);

  useEffect(() => {
    function onFloatingAudioToggle() {
      toggleAudio();
    }

    window.addEventListener("renzu-audio-toggle", onFloatingAudioToggle);
    return () => window.removeEventListener("renzu-audio-toggle", onFloatingAudioToggle);
  }, [audioPlaying, audioPaused, audioLoading, selected, deviceId, tier, backendMode]);

  // ── Read from here — start narration at a specific sentence index ──
  async function readFromHere(sentenceIdx) {
    if (!selected) return;
    const hasEssence = await deductEssence("audio");
    if (!hasEssence) return;
    stopAllAudio();
    setAudioError(false);
    setAudioLoading(true);
    setAudioStatus("");
    setAudioPlaying(false);
    setAudioPaused(false);
    setSelectionMenu(null);
    setTappedSentenceIdx(-1);

    // Make sure sentences are populated (audio needs the full body)
    if (sentencesRef.current.length === 0) {
      const _sents = splitSentences(selected.body);
      sentencesRef.current = _sents;
    }
    audioSegmentsRef.current = buildAudioSegments(sentencesRef.current);
    playbackActiveRef.current = true;
    selectionPlaybackRef.current = false;
    const startSentence = Math.max(0, sentenceIdx);
    const segmentIdx = audioSegmentsRef.current.findIndex(seg => seg.endIdx >= startSentence);
    sentenceIndexRef.current = segmentIdx >= 0 ? segmentIdx : 0;
    const myChainId = chainIdRef.current;
    runChain(myChainId).catch(() => { setAudioError(true); setAudioLoading(false); });
  }

  // ── Read selection — speak only the highlighted text then stop ──
  async function readSelection(text, sentenceIdx = -1) {
    if (!text || !text.trim()) return;
    const hasEssence = await deductEssence("audio");
    if (!hasEssence) return;
    stopAllAudio();
    setAudioError(false);
    setAudioLoading(true);
    setAudioStatus("");
    setAudioPlaying(false);
    setAudioPaused(false);
    setSelectionMenu(null);
    setTappedSentenceIdx(-1);

    const selectedSentenceIdx = Number.isFinite(Number(sentenceIdx)) ? Number(sentenceIdx) : -1;
    if (selectedSentenceIdx >= 0 && sentencesRef.current.length === 0 && selected) {
      sentencesRef.current = splitSentences(selected.body);
    }
    audioSegmentsRef.current = [{
      text: text.trim(),
      startIdx: selectedSentenceIdx >= 0 ? selectedSentenceIdx : 0,
      endIdx: selectedSentenceIdx >= 0 ? selectedSentenceIdx : 0
    }];
    sentenceIndexRef.current = 0;
    selectionPlaybackRef.current = true;
    playbackActiveRef.current = true;
    const myChainId = chainIdRef.current;
    runChain(myChainId).catch(() => { setAudioError(true); setAudioLoading(false); });
  }

  function switchVoice(v) {
    if (v === voice) return;
    // stopAllAudio bumps chainIdRef, killing any running chain
    stopAllAudio();
    setAudioError(false);
    setAudioPlaying(false);
    setAudioPaused(false);
    setAudioLoading(false);
    setAudioStatus("");
    setVoice(v);
  }

  // Auto-close reading controls when the reader scrolls downward.
  // Keeps settings panels from lingering over the text once reading resumes.
  useEffect(() => {
    readingSettingsScrollYRef.current = window.scrollY || 0;

    function onReadingScroll() {
      if (!selected) return;
      if (!readerSettingsOpen && !voicePickerOpen) {
        readingSettingsScrollYRef.current = window.scrollY || 0;
        return;
      }

      const currentY = window.scrollY || 0;
      const lastY = readingSettingsScrollYRef.current || 0;

      if (currentY > lastY + 8) {
        if (readerSettingsOpen) setReaderSettingsOpen(false);
        if (voicePickerOpen) setVoicePickerOpen(false);
      }

      readingSettingsScrollYRef.current = currentY;
    }

    window.addEventListener("scroll", onReadingScroll, { passive: true });
    return () => window.removeEventListener("scroll", onReadingScroll);
  }, [selected, readerSettingsOpen, voicePickerOpen]);

  // Close voice picker when chapter changes
  useEffect(() => {
    stopAllAudio();
    setAudioPlaying(false);
    setAudioPaused(false);
    setAudioError(false);
    setAudioLoading(false);
    setAudioStatus("");
    setVoicePickerOpen(false);
    setTappedSentenceIdx(-1);
    setSelectionMenu(null);
    sentencesRef.current = [];
    audioSegmentsRef.current = [];
  }, [selected]);

  function markChapterOpened(chapter) {
    if (!chapter) return;

    setReadingProgress(prev => {
      const readSet = new Set(Array.isArray(prev.chaptersRead) ? prev.chaptersRead : []);
      readSet.add(chapter.num);

      return {
        ...createEmptyProgress(),
        ...prev,
        lastChapterNum: chapter.num,
        lastChapterTitle: chapter.title,
        lastOpenedAt: new Date().toISOString(),
        chaptersRead: Array.from(readSet),
        positions: _optionalChain([prev, 'optionalAccess', _108 => _108.positions]) || {}
      };
    });
  }

  useEffect(() => {
    if (!selected) return;

    try {
      const raw = localStorage.getItem("renzu_codex_read_unlocks");
      codexProgressRef.current = raw ? JSON.parse(raw) : {};
    } catch (_) {
      codexProgressRef.current = {};
    }

    function saveProgressFlags() {
      try { localStorage.setItem("renzu_codex_read_unlocks", JSON.stringify(codexProgressRef.current || {})); } catch (_) {}
    }

    function readPercent() {
      const el = chapterCanvasRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.55);
      const seen = Math.min(total, Math.max(0, window.innerHeight * 0.72 - rect.top));
      return Math.round((seen / total) * 100);
    }

    function onScrollCodex() {
      const pct = readPercent();
      const key = selected.num;
      const state = codexProgressRef.current[key] || {};

      if (pct >= 40 && !state.trace) {
        state.trace = true;
        codexProgressRef.current[key] = state;
        saveProgressFlags();
        traceGuForChapter(selected);
      }

      const timeSpentMs = Date.now() - (chapterReadStartRef.current || Date.now());
      const enoughTime = timeSpentMs >= 20000;

      if (pct >= 85 && !state.unlocked && enoughTime) {
        state.unlocked = true;
        codexProgressRef.current[key] = state;
        saveProgressFlags();
        discoverGuForChapter(selected);
      }
    }

    const t = setTimeout(onScrollCodex, 500);
    window.addEventListener("scroll", onScrollCodex, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScrollCodex);
    };
  }, [selected, tier]);

  useEffect(() => {
    if (!selected) return;

    function updateReadingPosition() {
      const pct = getChapterReadPercent();
      if (pct <= 0) return;

      setReadingProgress(prev => {
        const positions = { ...(_optionalChain([prev, 'optionalAccess', _109 => _109.positions]) || {}) };
        const old = _optionalChain([positions, 'access', _110 => _110[selected.num], 'optionalAccess', _111 => _111.scrollPercent]) || 0;
        if (Math.abs(old - pct) < 2 && pct < 92) return prev;

        positions[selected.num] = {
          ...(positions[selected.num] || {}),
          chapterTitle: selected.title,
          scrollPercent: pct,
          completed: pct >= 92,
          updatedAt: new Date().toISOString()
        };

        return {
          ...createEmptyProgress(),
          ...(prev || {}),
          lastChapterNum: selected.num,
          lastChapterTitle: selected.title,
          lastOpenedAt: new Date().toISOString(),
          positions
        };
      });

      if (progressSyncTimerRef.current) clearTimeout(progressSyncTimerRef.current);
      progressSyncTimerRef.current = setTimeout(() => {
        syncReadingProgressToBackend(selected.num, selected.title, pct, pct >= 92);
      }, 1200);
    }

    const t = setTimeout(updateReadingPosition, 600);
    window.addEventListener("scroll", updateReadingPosition, { passive: true });
    window.addEventListener("pagehide", updateReadingPosition);

    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", updateReadingPosition);
      window.removeEventListener("pagehide", updateReadingPosition);
      updateReadingPosition();
    };
  }, [selected]);

  function continueReading() {
    if (!_optionalChain([readingProgress, 'optionalAccess', _112 => _112.lastChapterNum])) return;
    const chapter = TAGGED.find(c => c.num === readingProgress.lastChapterNum);
    if (chapter) {
      pendingResumeChapterRef.current = chapter.num;
      select(chapter);
    }
  }

  function resetReadingProgress() {
    const ok = window.confirm("Reset your reading journey on this device?");
    if (!ok) return;
    setReadingProgress(createEmptyProgress());
  }

  function formatProgressDate(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short"
      });
    } catch (_) {
      return "";
    }
  }

  function select(c) {
    markChapterOpened(c);
    chapterReadStartRef.current = Date.now();
    setSelected(c); setAiResponse(""); setAiQuestion("");
    try {
      window.history.pushState({ view: "chapter", num: c.num }, "", "#chapter-" + encodeURIComponent(c.num));
    } catch (_) {}
    setTimeout(() => {
      if (pendingResumeChapterRef.current === c.num && scrollToChapterPercent(c.num, "auto")) {
        pendingResumeChapterRef.current = null;
        return;
      }
      pendingResumeChapterRef.current = null;
      _optionalChain([topRef, 'access', _113 => _113.current, 'optionalAccess', _114 => _114.scrollIntoView, 'call', _115 => _115({ behavior: "auto", block: "start" })]);
      try { window.scrollTo({ top: 0, behavior: "auto" }); } catch (_) {}
    }, 0);
  }

  // Used by the in-app "← All" button. If we got here via a pushed chapter
  // history entry, step back through it (this fires popstate below, which
  // does the actual setSelected(null)); otherwise just clear selection.
  function goHome() {
    if (typeof window !== "undefined" && window.history.state && window.history.state.view === "chapter") {
      window.history.back();
    } else {
      setSelected(null); setAiResponse(""); setAiQuestion("");
      setTimeout(() => _optionalChain([topRef, 'access', _116 => _116.current, 'optionalAccess', _117 => _117.scrollIntoView, 'call', _118 => _118({ behavior: "smooth" })]), 50);
    }
  }

  // Make the device/browser back button return to the chapter list rather
  // than quitting the app, and the forward button re-open the chapter.
  useEffect(() => {
    if (!window.history.state) {
      try { window.history.replaceState({ view: "home" }, "", window.location.pathname + window.location.search); } catch (_) {}
    }
    function onPopState(e) {
      const state = e.state;
      if (state && state.view === "chapter" && state.num) {
        const c = TAGGED.find(ch => ch.num === state.num);
        setSelected(c || null);
      } else {
        setSelected(null);
      }
      setAiResponse(""); setAiQuestion("");
      setTimeout(() => _optionalChain([topRef, 'access', _119 => _119.current, 'optionalAccess', _120 => _120.scrollIntoView, 'call', _121 => _121({ behavior: "smooth" })]), 50);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // ── Copy attribution — silently appends source credit to any copied text ──
  useEffect(() => {
    if (!selected) return;
    function onCopy(e) {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) return;
      const selectedText = sel.toString();
      if (!selectedText.trim()) return;
      e.clipboardData.setData("text/plain", selectedText + "\n\n— The Legends of Ren Zu (Reverend Insanity · Gu Zhen Ren)");
      e.preventDefault();
    }
    document.addEventListener("copy", onCopy);
    return () => document.removeEventListener("copy", onCopy);
  }, [selected]);

  // ── Cancel in-progress long press on scroll.
  // The action menu itself stays open until the user taps outside or chooses an action.
  // This prevents Android scroll/touch jitter from dismissing it before a user can tap.
  useEffect(() => {
    function onScroll() {
      cancelLongPress();
    }

    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
    };
  }, []);

  useEffect(() => {
    if (!selected || !autoContinueAudioRef.current) return;

    const timer = setTimeout(() => {
      autoContinueAudioRef.current = false;
      toggleAudio();
    }, 520);

    return () => clearTimeout(timer);
  }, [selected]);

  // ── AI Scholar — talks to our own serverless function (/api/ai-chat),
  //    which holds the GROQ_API_KEY / GEMINI_API_KEY server-side. No keys in the browser.
  async function askAI(question) {
    if (!selected) return;
    const hasEssence = await deductEssence("chat");
    if (!hasEssence) return;
    setAiLoading(true); setAiResponse(""); setAiQuestion(question); setAiStreaming(false);
    setTimeout(() => _optionalChain([aiRef, 'access', _122 => _122.current, 'optionalAccess', _123 => _123.scrollIntoView, 'call', _124 => _124({ behavior: "smooth", block: "start" })]), 100);

    // Cap how much chapter text we send — keeps each request well within
    // free-tier token limits (Groq/Gemini) without losing the gist for
    // very long chapters.
    const MAX_CHARS = 9000;
    const bodyForAI = selected.body.length > MAX_CHARS
      ? selected.body.slice(0, MAX_CHARS) + "\n\n[…chapter truncated for length…]"
      : selected.body;

    const chapterIndexForAI = TAGGED
      .map(c => `Part ${c.num}: ${c.title}`)
      .join("\n");
    const selectedIdxForAI = TAGGED.findIndex(c => c.num === selected.num);
    const nearbyForAI = [TAGGED[selectedIdxForAI - 1], selected, TAGGED[selectedIdxForAI + 1]]
      .filter(Boolean)
      .map(c => `Part ${c.num}: ${c.title}\n${String(c.body || "").slice(0, 900)}`)
      .join("\n\n---\n\n");

    const userMsg = `Current Part: ${selected.num} — ${selected.title}\n\nCurrent passage text:\n${bodyForAI}\n\nNearby passage context:\n${nearbyForAI}\n\nFull Legends index:\n${chapterIndexForAI}\n\nUser question: ${question}\n\nAnswer by grounding in the current passage first, then connect to the wider Legends pattern where relevant.`;

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) {
        throw new Error(data.error || `AI request failed (${res.status})`);
      }
      setAiResponse(data.reply);
      discoverGuByIds(["wisdom"], "Ask Ren Zu");
    } catch (err) {
      setAiResponse(
        "⚠ Ren Zu is unavailable right now. " +
        (err && err.message ? err.message : "Please try again shortly.")
      );
    } finally {
      setAiLoading(false);
    }
  }

  // ── Design tokens per mode
  const D = mode === "dark";
  const S = mode === "scroll";

  // Fonts
  const headFont = "Metamorphous, 'Palatino Linotype', Georgia, serif";
  const bodyFont = "'IM Fell English', 'Palatino Linotype', Georgia, serif";

  // Background
  const bgGrad = D
    ? "#000000"
    : S
      ? "linear-gradient(170deg, #dfc48a 0%, #cba85e 20%, #be9844 45%, #c9a555 65%, #d4b468 80%, #dfc27e 100%)"
      : "radial-gradient(ellipse at 75% 8%, #ffffff 0%, #ece8de 100%)";

  // Surface cards
  const surface    = D ? "rgba(0,0,0,0.80)"   : S ? "rgba(185,145,65,0.22)"  : "rgba(255,255,253,0.55)";
  const surfaceHov = D ? "rgba(0,0,0,0.95)"   : S ? "rgba(185,145,65,0.36)"  : "rgba(255,255,255,0.78)";

  // Borders
  const border    = D ? "rgba(255,255,255,0.07)" : S ? "rgba(100,60,10,0.25)"  : "rgba(0,0,0,0.09)";
  const borderHov = D ? "rgba(255,255,255,0.28)" : S ? "rgba(80,42,8,0.60)"  : "rgba(0,0,0,0.22)";

  // Text
  const text    = D ? "#dddbd5" : S ? "#2a1502" : "#0d0c09";
  const textMid = D ? "#7a7872" : S ? "#5c3410" : "#5a5650";
  const textDim = D ? "#6b6860" : S ? "#a07840" : "#8a8680";
  const iconColor = D ? "#9a9890" : S ? "#7a4e18" : "#4a4642";
  const glyphColor = D ? "#c8c6c0" : S ? "#4a2d08" : "#2e2a26";
  const ghostN  = D ? "rgba(255,255,255,0.045)" : S ? "rgba(80,42,8,0.09)"   : "rgba(0,0,0,0.048)";

  // Inputs
  const inputBg = D ? "rgba(0,0,0,0.88)" : S ? "rgba(175,130,50,0.28)"  : "rgba(255,255,255,0.55)";

  // Header
  const headerBg = D ? "rgba(0,0,0,0.92)" : S ? "rgba(232,210,158,0.82)"  : "rgba(242,240,235,0.70)";
  // Scroll header gets a subtle crack-echo glow
  const headerCrackGlow = S ? "inset 0 -1px 0 rgba(80,35,5,0.40), 0 2px 20px rgba(50,20,2,0.30)" : "";

  const blur   = S ? "none" : "blur(28px) saturate(1.6)";
  const shadow = D
    ? "0 2px 40px rgba(0,0,0,0.9), 0 1px 4px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)"
    : S
      ? "0 1px 8px rgba(60,28,4,0.18), 0 0 0 1px rgba(80,42,8,0.12)"
      : "0 2px 36px rgba(0,0,0,0.055), 0 1px 3px rgba(0,0,0,0.03)";
  const shadowHov = D
    ? "0 8px 64px rgba(0,0,0,0.95), 0 2px 12px rgba(255,255,255,0.04), 0 0 0 1px rgba(255,255,255,0.08)"
    : S
      ? "0 3px 18px rgba(60,28,4,0.28), 0 0 0 1px rgba(80,42,8,0.22)"
      : "0 8px 60px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.045)";
  const topEdge    = D ? "inset 0 1px 0 rgba(255,255,255,0.065)" : S ? "inset 0 1px 0 rgba(220,185,100,0.45)" : "inset 0 1px 0 rgba(255,255,255,0.85)";
  const accentLine = D ? "rgba(255,255,255,0.14)" : S ? "rgba(80,42,8,0.30)" : "rgba(0,0,0,0.15)";

  // Tag pills
  const tagActiveBg     = D ? "rgba(255,255,255,0.10)" : S ? "rgba(101,66,20,0.18)" : "rgba(0,0,0,0.08)";
  const tagActiveBorder = D ? "rgba(255,255,255,0.35)" : S ? "rgba(101,66,20,0.60)" : "rgba(0,0,0,0.28)";
  const tagActiveColor  = D ? "#ffffff"                : S ? "#2d1a05"               : "#0d0c09";

  // Squircle helper — smooth CSS approximation: equal large radii
  const sq = (r = 22) => ({
    borderRadius: r,
    background: surface,
    backdropFilter: blur,
    WebkitBackdropFilter: blur,
    border: `1px solid ${border}`,
    boxShadow: `${shadow}, ${topEdge}`,
  });

  // Floating squircle style for "Entirety" theme cards — fading/ghostly
  const sqFloat = {
    borderRadius: 24,
    background: D
      ? "rgba(0,0,0,0.55)"
      : S
        ? "rgba(198,148,52,0.10)"
        : "rgba(255,255,253,0.30)",
    backdropFilter: "blur(18px) saturate(1.4)",
    WebkitBackdropFilter: "blur(18px) saturate(1.4)",
    border: `1px solid ${D ? "rgba(255,255,255,0.06)" : S ? "rgba(180,130,40,0.18)" : "rgba(0,0,0,0.06)"}`,
    boxShadow: D
      ? "0 8px 48px rgba(0,0,0,0.6)"
      : S
        ? "0 6px 32px rgba(50,20,2,0.15)"
        : "0 8px 48px rgba(0,0,0,0.04)",
    maskImage: "radial-gradient(ellipse 90% 85% at 50% 48%, black 55%, transparent 100%)",
    WebkitMaskImage: "radial-gradient(ellipse 90% 85% at 50% 48%, black 55%, transparent 100%)",
  };

  // Scroll-specific decorative border style for cards
  const scrollCardDeco = S ? {
    backgroundImage: "none",
    borderImage: "none",
    outline: "none",
  } : {};

  const firstLetter = selected ? selected.body.charAt(0) : "";
  const restOfBody  = selected ? selected.body.slice(1) : "";

  const readerTextMaxWidth = readerSettings.textWidth === "narrow"
    ? 620
    : readerSettings.textWidth === "wide"
      ? 820
      : 720;
  const readerCardPadding = readerSettings.textWidth === "narrow"
    ? "34px clamp(24px, 7vw, 64px)"
    : readerSettings.textWidth === "wide"
      ? "34px clamp(22px, 4vw, 44px)"
      : "36px clamp(24px, 5vw, 52px)";
  const readerSentenceGap = readerSettings.paragraphSpacing === "compact"
    ? 0
    : readerSettings.paragraphSpacing === "airy"
      ? 0.14
      : 0.06;

  // Sentences are always split from restOfBody (body minus the drop-cap letter)
  // so the big first letter never appears twice.
function getOrBuildSentences() {
    const key = selected ? selected.num : null;
    if (chapterKeyRef.current !== key || sentencesRef.current.length === 0) {
        chapterKeyRef.current = key;
        sentencesRef.current = selected ? splitSentences(selected.body) : [];
    }
    return sentencesRef.current;
}

  // Build sentence-highlighted body for narration mode OR tap-select mode
  function renderBodyWithHighlight() {
    const sentences = getOrBuildSentences();

    // Long-press select mode: every sentence responds to long press
    if (sentences.length > 0) {
      return sentences.map((s, i) => {
        const isActive = i === tappedSentenceIdx;
        const isNarrating = i >= activeSentenceIdx && i <= activeSentenceEndIdx && activeSentenceIdx >= 0 && (audioPlaying || audioPaused);
        const isHighlighted = !!highlightFor(selected, i);
        return (
                    React.createElement('span', {
                        key: i,
                        'data-sent-idx': i,
                        onPointerDown: e => handleSentencePointerDown(i, s, e),
                        onPointerMove: handleSentencePointerMove,
                        onPointerUp: handleSentencePointerUp,
                        onPointerCancel: handleSentencePointerUp,
                        onContextMenu: e => {
                            e.preventDefault();
                            // If already active on this sentence, do nothing (prevents Android
                            // contextmenu from racing the long-press timer and toggling off).
                            if (tappedSentenceIdxRef.current === i) { return; }
                            setTappedSentenceIdx(i);
                            setSelectionMenu({ text: s, sentenceIdx: i, x: e.clientX, y: e.clientY });
                            menuShownAtRef.current = Date.now();
                        },
                        style: {
                            cursor: "default",
                            background: isNarrating
                                ? (D ? "rgba(255,255,255,0.14)" : S ? "rgba(139,94,26,0.24)" : "rgba(212,168,60,0.32)")
                                : isActive
                                  ? (D ? "rgba(255,255,255,0.13)" : S ? "rgba(139,94,26,0.20)" : "rgba(212,168,60,0.28)")
                                  : isHighlighted
                                    ? (D ? "rgba(216,163,77,0.16)" : S ? "rgba(139,94,26,0.20)" : "rgba(212,168,60,0.22)")
                                    : "transparent",
                            borderRadius: 3,
                            boxShadow: isNarrating
                                ? `0 0 0 1.5px ${D ? "rgba(255,255,255,0.30)" : S ? "rgba(139,94,26,0.42)" : "rgba(200,150,30,0.52)"}`
                                : isActive
                                  ? `0 0 0 1.5px ${D ? "rgba(255,255,255,0.28)" : S ? "rgba(139,94,26,0.40)" : "rgba(200,150,30,0.48)"}`
                                  : isHighlighted
                                    ? `0 0 0 1px ${D ? "rgba(216,163,77,0.28)" : S ? "rgba(139,94,26,0.34)" : "rgba(200,150,30,0.35)"}`
                                    : "none",
                            transition: "background 0.18s, box-shadow 0.18s",
                            WebkitTapHighlightColor: "transparent",
                            WebkitTouchCallout: "none",
                            outline: "none",
                            touchAction: "pan-y",
                            pointerEvents: "auto",
                            userSelect: "none",
                            WebkitUserSelect: "none",
                        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 5971}}

            , highlightThemed(s, query, S, D), " "
          )
        );
      });
    }
    return React.createElement(React.Fragment, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6019}}, highlightThemed(selected.body, query, S, D));
  }

  const continueChapter = _optionalChain([readingProgress, 'optionalAccess', _125 => _125.lastChapterNum])
    ? TAGGED.find(c => c.num === readingProgress.lastChapterNum) || null
    : null;
  const chaptersReadCount = Array.isArray(_optionalChain([readingProgress, 'optionalAccess', _126 => _126.chaptersRead]))
    ? readingProgress.chaptersRead.length
    : 0;
  const readingCompletion = TAGGED.length > 0
    ? Math.round((chaptersReadCount / TAGGED.length) * 100)
    : 0;
  const lastProgressText = formatProgressDate(_optionalChain([readingProgress, 'optionalAccess', _127 => _127.lastOpenedAt]));
  const selectedIndex = selected ? TAGGED.findIndex(c => c.num === selected.num) : -1;
  const prevChapter = selectedIndex > 0 ? TAGGED[selectedIndex - 1] : null;
  const nextChapter = selectedIndex >= 0 && selectedIndex < TAGGED.length - 1 ? TAGGED[selectedIndex + 1] : null;

  // Scroll progress bar color
  const progressColor = S
    ? "linear-gradient(90deg, rgba(139,94,26,0.9), rgba(180,130,40,0.85))"
    : D
      ? "linear-gradient(90deg, rgba(220,220,220,0.8), rgba(255,255,255,0.9))"
      : "linear-gradient(90deg, rgba(0,0,0,0.3), rgba(0,0,0,0.18))";

  const selectionMenuLeft = selectionMenu && typeof window !== "undefined"
    ? Math.min(Math.max(Number(selectionMenu.x || window.innerWidth / 2), 118), window.innerWidth - 118)
    : 0;
  const selectionMenuTop = selectionMenu && typeof window !== "undefined"
    ? Math.min(Math.max(Number(selectionMenu.y || 120) + 14, 76), Math.max(92, window.innerHeight - 390))
    : 0;

  return (
    React.createElement('div', { style: {
      minHeight: "100vh",
      background: bgGrad,
      color: text,
      fontFamily: headFont,
      transition: "background 0.7s, color 0.5s",
      position: "relative",
      overflowX: "hidden",
      opacity: transitioning ? 0 : 1,
      filter: transitioning ? "blur(6px)" : "none",
      transitionProperty: transitioning ? "opacity, filter" : "background, color",
      userSelect: "none",
    }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6051}}
      , React.createElement('style', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6064}}, `
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        html, body { background: ${D ? "#000000" : S ? "#cba85e" : "#ece8de"} !important; }
        @keyframes inkBleed { 0% { opacity: 0; transform: scale(0.84) translateY(6px); filter: blur(4px); } 55% { opacity: 1; filter: blur(0px); } 100% { transform: scale(1) translateY(0); } }
        @keyframes ghostPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
        @keyframes shimmer { 0% { background-position: -600px 0; } 100% { background-position: 600px 0; } }
        @keyframes heroNumReveal { from { opacity: 0; transform: translateY(36px) scale(0.88); filter: blur(10px); } to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); } }
        @keyframes dropCapIn { from { opacity: 0; transform: scale(1.25) translateY(-4px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes blobDrift { 0% { transform: translate(0,0) scale(1); } 100% { transform: translate(40px, 30px) scale(1.08); } }
        @keyframes parchmentDrift { 0% { opacity: 0.7; } 50% { opacity: 1; } 100% { opacity: 0.7; } }
        .card-in { animation: inkBleed 0.44s cubic-bezier(.2,.8,.4,1) both; }
        .card-in:nth-child(1)  { animation-delay: 0.00s; }
        .card-in:nth-child(2)  { animation-delay: 0.04s; }
        .card-in:nth-child(3)  { animation-delay: 0.08s; }
        .card-in:nth-child(4)  { animation-delay: 0.12s; }
        .card-in:nth-child(5)  { animation-delay: 0.16s; }
        .card-in:nth-child(6)  { animation-delay: 0.20s; }
        .card-in:nth-child(7)  { animation-delay: 0.24s; }
        .card-in:nth-child(8)  { animation-delay: 0.28s; }
        .card-in:nth-child(n+9){ animation-delay: 0.32s; }
        input::placeholder { color: ${textDim}; font-family: ${headFont}; }
        * { box-sizing: border-box; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
        .selectable, .selectable * { -webkit-user-select: text !important; user-select: text !important; }
        html { scrollbar-width: thin; scrollbar-color: ${borderHov} transparent; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb {
          background-color: ${borderHov};
          border-radius: 99px;
          border: 2px solid transparent;
          background-clip: content-box;
        }
        ::-webkit-scrollbar-thumb:hover {
          background-color: ${text};
          background-clip: content-box;
        }
        .ghost-num { animation: ghostPulse 7s ease-in-out infinite; }
        .hero-num  { animation: heroNumReveal 0.9s cubic-bezier(.2,.8,.3,1) both; }
        .drop-cap  { animation: dropCapIn 0.65s cubic-bezier(.2,.8,.3,1) 0.12s both; }
        .ai-appear { animation: fadeUp 0.42s ease both; }
        .tag-pill:hover { border-color: ${borderHov} !important; color: ${text} !important; }
        .prompt-btn:hover { color: ${text} !important; border-color: ${borderHov} !important; background: ${D ? "rgba(255,255,255,0.05)" : S ? "rgba(80,42,8,0.08)" : "rgba(0,0,0,0.04)"} !important; }
        span[data-sent-idx] { outline: none !important; -webkit-tap-highlight-color: transparent; }
        span[data-sent-idx]:focus { outline: none !important; }
        .chapter-audio-whisper { position: absolute; right: 22px; top: 20px; z-index: 2; width: min(320px, 42vw); text-align: right; pointer-events: none; }
        .chapter-audio-hero { position: absolute; right: 6px; top: 74px; z-index: 3; }
        @media (max-width: 620px) {
          .chapter-audio-whisper { position: relative; right: auto; top: auto; width: 100%; text-align: left; margin-top: 10px; }
          .chapter-audio-hero { position: relative; right: auto; top: auto; margin-top: 12px; width: 100%; }
        }
      `)

      , showIntro && React.createElement(IntroScreen, { onDone: () => setShowIntro(false), __self: this, __source: {fileName: _jsxFileName, lineNumber: 6116}} )

      /* Progress bar */
      , React.createElement(ScrollProgress, { dark: D, customColor: progressColor, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6119}} )

      /* Backgrounds */
      , React.createElement(StarField, { dark: D, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6122}} )
      , React.createElement(InkBlobs, { show: !D && !S, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6123}} )
      , React.createElement(ParchmentOverlay, { scroll: S, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6124}} )

      /* ── HEADER ── */
      , React.createElement('div', { ref: topRef, style: { position: "sticky", top: "max(8px, env(safe-area-inset-top, 8px))", zIndex: 80, padding: "0 12px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6127}}
        , React.createElement('div', { style: {
          maxWidth: 820, margin: "0 auto",
          borderRadius: 22,
          backdropFilter: blur,
          WebkitBackdropFilter: blur,
          background: headerBg,
          border: `1px solid ${border}`,
          boxShadow: D
            ? "0 8px 32px rgba(0,0,0,0.85), 0 2px 8px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)"
            : S
              ? "0 6px 28px rgba(45,18,2,0.28), 0 2px 6px rgba(80,42,8,0.18), inset 0 1px 0 rgba(220,185,100,0.40)"
              : "0 6px 28px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.85)",
          transition: "background 0.6s, border-color 0.5s, box-shadow 0.5s",
          position: "relative",
          overflow: "visible",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6128}}

          /* Dark theme ambient glow */
          , D && (
            React.createElement('div', { style: { position:"absolute", inset:0, pointerEvents:"none", borderRadius:22,
              background:"radial-gradient(ellipse 70% 120% at 20% 50%, rgba(255,255,255,0.02) 0%, transparent 60%)",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6147}} )
          )
          /* Header ambient particles removed for cleaner mobile UI */
        , React.createElement('div', { style: { padding: "10px 16px", overflow: "visible" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6152}}
          , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, position: "relative", minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6153}}
            , selected ? (
              React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0, flex: 1, overflow: "hidden" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6155}}
                  , React.createElement('button', { onClick: goHome, style: { background: "none", border: "none", color: textMid, cursor: "pointer", fontSize: 12, padding: "5px 8px", fontFamily: "inherit", letterSpacing: "0.06em", borderRadius: 8, transition: "background 0.15s", flexShrink: 0 },
                    onMouseEnter: e => e.currentTarget.style.background = D ? "rgba(255,255,255,0.07)" : S ? "rgba(101,66,20,0.10)" : "rgba(0,0,0,0.05)",
                    onMouseLeave: e => e.currentTarget.style.background = "transparent", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6156}}
, "← All" )
                  , React.createElement('span', { style: { color: textDim, fontSize: 12, flexShrink: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6160}}, "·")
                  , React.createElement('span', { style: { fontSize: 9, color: textDim, letterSpacing: "0.22em", textTransform: "uppercase", flexShrink: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6161}}, "Part " , selected.num)
                  , React.createElement('span', { style: { fontSize: 14, fontWeight: 500, color: text, fontFamily: headFont, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6162}}, selected.title)
                )
            ) : (
              React.createElement('div', { style: { minWidth: 0, flex: 1, display: "flex", flexDirection: "column", gap: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6165}}
                , React.createElement('div', { style: { fontSize: 7, letterSpacing: "0.15em", color: textDim, textTransform: "uppercase", fontFamily: headFont, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6166}}, "Reverend Insanity · Gu Zhen Ren"

                )
                , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "58px minmax(0, 1fr)", gap: 12, alignItems: "center", minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6169}}
                  , React.createElement('div', { style: {
                    width: 58, height: 62,
                    borderRadius: "38% / 32%",
                    overflow: "hidden",
                    border: `1px solid ${D ? "rgba(255,255,255,0.12)" : S ? "rgba(140,90,20,0.30)" : "rgba(0,0,0,0.10)"}`,
                    boxShadow: D ? "0 2px 12px rgba(0,0,0,0.6)" : S ? "0 2px 8px rgba(80,40,5,0.20)" : "0 2px 10px rgba(0,0,0,0.08)",
                    position: "relative",
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6170}}
                    , React.createElement('img', { src: IMG_COLOR, srcSet: IMG_COLOR_SRCSET, alt: "", style: { width:"100%", height:"100%", objectFit:"cover", objectPosition:"center top", display:"block" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6178}} )
                    , React.createElement('div', { style: { position:"absolute", inset:0, background: D ? "rgba(0,0,0,0.25)" : S ? "rgba(180,130,40,0.08)" : "rgba(255,255,255,0.05)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6179}} )
                  )
                  , React.createElement('div', { style: { minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6181}}
                    , React.createElement('div', { style: { fontSize: "clamp(12px, 3.2vw, 18px)", fontWeight: 700, fontFamily: headFont, letterSpacing: S ? "0.02em" : "-0.02em", color: text, lineHeight: 1.12, overflowWrap: "anywhere" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6182}}, "The Legends Of Ren Zu"

                    )
                    , React.createElement('div', { style: { fontSize: "clamp(8px, 2vw, 12px)", color: textDim, letterSpacing: "0.12em", marginTop: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6185}}, "人祖传说"

                    )
                  )
                )
              )
            )

            , (true) && (
              React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginLeft: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6194}}
                , React.createElement(NavigationMenu, {
                  open: showNavMenu,
                  onToggle: () => setShowNavMenu(v => !v),
                  onClose: () => setShowNavMenu(false),
                  D: D,
                  S: S,
                  mode: mode,
                  onThemeCycle: cycleMode,
                  onHome: goHome,
                  onContinue: continueReading,
                  onProfile: () => setShowProfile(true),
                  onTreasure: () => openTreasureYellowHeaven(),
                  onCodex: () => setShowCodex(true),
                  onHall: () => setShowHall(true),
                  onBookmarks: () => {
                    if (!requireLoginForSavedFeature()) return;
                    setShowBookmarks(true);
                  },
                  onHighlights: () => {
                    if (!requireLoginForSavedFeature()) return;
                    setShowHighlights(true);
                  },
                  onNotes: () => {
                    if (!requireLoginForSavedFeature()) return;
                    setShowNotes(true);
                  },
                  onInstall: installApp,
                  onSettings: () => {
                    setShowSettingsHub(true);
                  },
                  onBookmarkChapter: () => selected && toggleChapterBookmark(selected),
                  onToggleAudio: toggleAudio,
                  isReading: !!selected,
                  isChapterBookmarked: !!chapterBookmarkFor(selected),
                  audioPlaying: audioPlaying,
                  audioPaused: audioPaused,
                  audioLoading: audioLoading,
                  hasContinue: !!continueChapter, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6195}}
                )
              )
            )
          )

          , !selected && (
            React.createElement('div', { style: { marginTop: 14 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6239}}
              /* Search + filter icon on one row */
              , React.createElement('div', { style: { display: "flex", gap: 8, alignItems: "center" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6241}}
                , React.createElement('div', { style: { position: "relative", flex: 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6242}}
                  , React.createElement('svg', { width: "15", height: "15", viewBox: "0 0 24 24"   , fill: "none", stroke: glyphColor, strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", style: { position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6243}}
                    , React.createElement('circle', { cx: "11", cy: "11", r: "7", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6244}} ), React.createElement('line', { x1: "21", y1: "21", x2: "16.2", y2: "16.2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6244}} )
                  )
                  , React.createElement('input', { value: query, onChange: e => setQuery(e.target.value),
                    placeholder: "Search chapters…" ,
                    style: { width: "100%", background: inputBg, border: `1px solid ${border}`, color: text, padding: "9px 32px 9px 34px", fontSize: 13, borderRadius: 12, outline: "none", fontFamily: headFont, transition: "border-color 0.15s" },
                    onFocus: e => e.target.style.borderColor = borderHov,
                    onBlur: e => e.target.style.borderColor = border, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6246}}
                  )
                  , query && (
                    React.createElement('button', { onClick: () => setQuery(""), 'aria-label': "Clear",
                      style: { position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", color: textDim, background: "transparent", border: "none", cursor: "pointer", fontSize: 14, borderRadius: "50%", padding: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6253}}
, "✕")
                  )
                )
                /* Filter toggle button */
                , React.createElement('button', { onClick: () => {
                    if (!themeOpen) {
                      _optionalChain([topRef, 'access', _128 => _128.current, 'optionalAccess', _129 => _129.scrollIntoView, 'call', _130 => _130({ behavior: "smooth", block: "start" })]);
                    }
                    setThemeOpen(o => !o);
                  }, title: "Filter by theme"  ,
                  style: {
                    flexShrink: 0, width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center",
                    background: theme !== "all" ? tagActiveBg : inputBg,
                    border: `1px solid ${theme !== "all" ? tagActiveBorder : border}`,
                    color: theme !== "all" ? tagActiveColor : textDim,
                    cursor: "pointer", transition: "all 0.15s",
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6259}}

                  , React.createElement('svg', { width: "14", height: "14", viewBox: "0 0 24 24"   , fill: "none", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6273}}
                    , React.createElement('path', { d: "M4 6h16" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 6274}} )
                    , React.createElement('circle', { cx: "9", cy: "6", r: "1.5", fill: "currentColor", stroke: "none", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6275}} )
                    , React.createElement('path', { d: "M4 12h16" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 6276}} )
                    , React.createElement('circle', { cx: "15", cy: "12", r: "1.5", fill: "currentColor", stroke: "none", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6277}} )
                    , React.createElement('path', { d: "M4 18h16" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 6278}} )
                    , React.createElement('circle', { cx: "11", cy: "18", r: "1.5", fill: "currentColor", stroke: "none", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6279}} )
                  )
                )
              )

              /* Theme pills — shown inline below when open */
              , themeOpen && (
                React.createElement('div', { style: { marginTop: 8, display: "flex", flexWrap: "wrap", gap: 5, animation: "fadeUp 0.15s ease both" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6286}}
                  , THEMES.map(th => {
                    const act = theme === th;
                    return (
                      React.createElement('button', { key: th, onClick: () => { setTheme(th); if (th !== "all") setThemeOpen(false); }, className: "tag-pill", style: {
                        padding: "4px 12px", fontSize: 10, borderRadius: 999,
                        border: `1px solid ${act ? tagActiveBorder : border}`,
                        background: act ? tagActiveBg : "transparent",
                        color: act ? tagActiveColor : textDim,
                        cursor: "pointer", fontFamily: headFont,
                        textTransform: "capitalize", letterSpacing: "0.08em",
                        transition: "all 0.15s",
                      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6290}}, th)
                    );
                  })
                )
              )
            )
          )
        )

        )
      )

      /* ── CONTENT ── */
      , React.createElement('div', { style: { maxWidth: 820, margin: "0 auto", padding: "28px 24px 120px", position: "relative", zIndex: 2 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6311}}

        /* ── CHAPTER LIST ── */
        , !selected && (
          React.createElement(React.Fragment, null
            , continueChapter && (
              React.createElement('div', { style: {
                ...sq(24),
                padding: "18px 18px 16px",
                marginBottom: 16,
                background: D
                  ? "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.03))"
                  : S
                    ? "linear-gradient(180deg, rgba(180,130,40,0.14), rgba(139,94,26,0.08))"
                    : "linear-gradient(180deg, rgba(255,255,255,0.82), rgba(255,255,255,0.55))",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6317}}
                , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 10, flexWrap: "wrap" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6327}}
                  , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6328}}
                    , React.createElement('div', { style: { fontSize: 9, color: textDim, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: headFont, marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6329}}, "Continue Reading"

                    )
                    , React.createElement('div', { style: { fontFamily: headFont, fontSize: 17, color: text, lineHeight: 1.3 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6332}}, "Part "
                       , continueChapter.num, ": " , continueChapter.title
                    )
                  )
                  , React.createElement('button', { onClick: continueReading,
                    style: {
                      padding: "10px 14px", borderRadius: 12, border: `1px solid ${border}`,
                      background: D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.16)" : "rgba(0,0,0,0.06)",
                      color: text, fontFamily: headFont, fontSize: 11, fontWeight: 600, cursor: "pointer",
                    }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6336}}, "Open Last Entry"

                  )
                )
                , React.createElement('div', { style: { fontSize: 11.5, color: textMid, lineHeight: 1.7, marginBottom: 10, fontFamily: bodyFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6345}}
                  , chaptersReadCount, " of "  , TAGGED.length, " entries opened · "    , readingCompletion, "% journey mapped"
                  , _optionalChain([readingProgress, 'optionalAccess', _131 => _131.positions, 'optionalAccess', _132 => _132[readingProgress.lastChapterNum], 'optionalAccess', _133 => _133.scrollPercent]) ? ` · ${readingProgress.positions[readingProgress.lastChapterNum].scrollPercent}% through current entry` : ""
                  , lastProgressText ? ` · Last opened ${lastProgressText}` : ""
                )
                , React.createElement('div', { style: { height: 8, borderRadius: 999, overflow: "hidden", background: D ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6350}}
                  , React.createElement('div', { style: {
                    width: `${readingCompletion}%`, height: "100%",
                    background: progressColor
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6351}} )
                )
              )
            )

            , React.createElement('div', { style: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6359}}
              , React.createElement('div', { style: { fontSize: 10, color: textDim, letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6360}}
                , query || theme !== "all" ? `${filtered.length} ${filtered.length === 1 ? "result" : "results"}` : "44 chapters · 42 entries"
              )
              , React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6363}}
                , React.createElement('div', {
                  role: "button",
                  tabIndex: 0,
                  onClick: () => openTreasureYellowHeaven(),
                  onKeyDown: e => { if (e.key === "Enter" || e.key === " ") openTreasureYellowHeaven(); },
                  title: `${essenceStatus()} · Open Treasure Yellow Heaven`,
                  style: {
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "5px 12px 5px 6px", borderRadius: 999,
                  background: D
                    ? "linear-gradient(180deg, rgba(255,255,255,0.075), rgba(255,255,255,0.035))"
                    : S
                      ? "linear-gradient(180deg, rgba(139,94,26,0.16), rgba(139,94,26,0.08))"
                      : "linear-gradient(180deg, rgba(255,255,255,0.82), rgba(0,0,0,0.035))",
                  border: `1px solid ${border}`,
                  color: text,
                  fontFamily: headFont,
                  fontSize: 11,
                  cursor: "pointer",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease",
                  boxShadow: D ? "inset 0 1px 0 rgba(255,255,255,0.07)" : "inset 0 1px 0 rgba(255,255,255,0.65)",
                  ...getTierGlowStyle()
                },
                  onMouseEnter: e => { 
                    e.currentTarget.style.transform = "translateY(-1px)"; 
                    const customBorder = _optionalChain([getTierGlowStyle, 'call', _134 => _134(), 'optionalAccess', _135 => _135.borderColor]);
                    e.currentTarget.style.borderColor = customBorder ? customBorder.replace("0.55", "0.82").replace("0.6", "0.9").replace("0.5", "0.8") : borderHov; 
                  },
                  onMouseLeave: e => { 
                    e.currentTarget.style.transform = "translateY(0)"; 
                    e.currentTarget.style.borderColor = _optionalChain([getTierGlowStyle, 'call', _136 => _136(), 'optionalAccess', _137 => _137.borderColor]) || border; 
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6364}}

                  , React.createElement('span', { style: {
                    width: 24, height: 24, borderRadius: "50%",
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    fontFamily: headFont, fontSize: 12, fontWeight: 800,
                    color: D ? "#f5d082" : S ? "#5d3509" : "#8a5b18",
                    background: D ? "rgba(216,163,77,0.12)" : S ? "rgba(139,94,26,0.12)" : "rgba(216,163,77,0.11)",
                    border: `1px solid ${D ? "rgba(245,208,130,0.28)" : S ? "rgba(93,53,9,0.28)" : "rgba(138,91,24,0.24)"}`,
                    boxShadow: D ? "0 0 14px rgba(216,163,77,0.16)" : "0 0 12px rgba(138,91,24,0.10)",
                    lineHeight: 1,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6397}}, getTierIcon())
                  , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6407}}, getTierName())
                )
                , React.createElement(ThemeCycler, { mode: mode, onClick: cycleMode, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6409}} )
              )
            )
            , filtered.length === 0 && (
              React.createElement('div', { style: { ...sq(20), padding: "48px 24px", textAlign: "center", color: textDim, fontSize: 13 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6413}}, "Nothing found." )
            )
            , filtered.map((c) => {
              const isHov = hovered === c.num;
              return (
                React.createElement('div', { key: c.num, className: "card-in",
                  onClick: () => select(c),
                  onMouseEnter: () => setHovered(c.num),
                  onMouseLeave: () => setHovered(null),
                  style: {
                    ...(theme === "all" && !query ? sqFloat : sq(22)),
                    background: isHov ? surfaceHov : surface,
                    borderColor: isHov ? borderHov : border,
                    boxShadow: isHov ? `${shadowHov}, ${topEdge}` : `${shadow}, ${topEdge}`,
                    cursor: "pointer", marginBottom: 10, overflow: "visible",
                    position: "relative",
                    transform: isHov ? "translateY(-2px)" : "translateY(0)",
                    transition: "border-color 0.22s, box-shadow 0.22s, background 0.22s, transform 0.22s",
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6418}}

                  , React.createElement('div', { className: "ghost-num", style: { position: "absolute", inset: 0, borderRadius: 22, overflow: "hidden", pointerEvents: "none" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6433}}
                    , React.createElement('div', { style: { position: "absolute", right: -6, top: "50%", transform: `translateY(-50%) scale(${isHov ? 1.08 : 1})`, fontSize: 108, fontWeight: 900, fontFamily: headFont, color: ghostN, lineHeight: 1, userSelect: "none", letterSpacing: "-0.06em", transition: "transform 0.38s cubic-bezier(.2,.8,.3,1)" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6434}}
                      , c.num.replace(" & ", "·")
                    )
                  )
                  /* Left accent stripe */
                  , React.createElement('div', { style: { position: "absolute", left: 0, top: 0, bottom: 0, width: 3, borderRadius: "22px 0 0 22px", background: isHov ? (S ? "linear-gradient(180deg, rgba(180,130,40,0.7) 0%, rgba(139,94,26,0.3) 100%)" : D ? "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(200,200,200,0.15) 100%)" : "rgba(0,0,0,0.18)") : "transparent", transition: "background 0.25s" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6439}} )
                  , React.createElement('div', { style: { padding: "19px 20px 19px 22px", position: "relative" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6440}}
                    , React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 7, flexWrap: "wrap" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6441}}
                      , React.createElement('span', { style: { fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: textDim, paddingRight: 10, borderRight: `1px solid ${border}`, lineHeight: 1, fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6442}}, "Part " , c.num)
                      , React.createElement('span', { style: { fontSize: 16, fontWeight: 600, fontFamily: headFont, color: text, letterSpacing: S ? "0.02em" : "-0.01em", lineHeight: 1.3 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6443}}, highlightThemed(c.title, query, S, D))
                      , Array.isArray(_optionalChain([readingProgress, 'optionalAccess', _138 => _138.chaptersRead])) && readingProgress.chaptersRead.includes(c.num) && (
                        React.createElement('span', { style: { fontSize: 8, padding: "3px 8px", borderRadius: 999, border: `1px solid ${border}`, color: textDim, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6445}}, "Opened"

                        )
                      )
                      , _optionalChain([readingProgress, 'optionalAccess', _139 => _139.lastChapterNum]) === c.num && (
                        React.createElement('span', { style: { fontSize: 8, padding: "3px 8px", borderRadius: 999, border: `1px solid ${borderHov}`, color: text, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6450}}, "Last Opened"

                        )
                      )
                    )
                    , React.createElement('div', { style: { fontSize: 12.5, color: textMid, lineHeight: 1.68, maxWidth: "80%", fontFamily: bodyFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6455}}
                      , highlightThemed(c.body.slice(0, 135).replace(/\n/g, " "), query, S, D), "…"
                    )
                    , c.tags.length > 0 && (
                      React.createElement('div', { style: { display: "flex", flexWrap: "wrap", gap: 4, marginTop: 11 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6459}}
                        , c.tags.slice(0, 5).map(tag => (
                          React.createElement('span', { key: tag, style: { fontSize: 9, padding: "2px 9px", borderRadius: 999, border: `1px solid ${border}`, color: textDim, textTransform: "capitalize", letterSpacing: "0.1em", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6461}}, tag)
                        ))
                      )
                    )
                  )
                )
              );
            })

            /* ── SOCIAL LINKS ── */
            , React.createElement('div', { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 7, marginTop: 26 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6471}}
              , React.createElement('div', { style: { display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6472}}
                , React.createElement('img', { src: IMG_LOGO, alt: "The Omniarch" , style: { width: 90, height: 90, borderRadius: "50%", objectFit: "cover", border: "1px solid rgba(216, 163, 77, 0.35)", filter: "drop-shadow(0 8px 24px rgba(212,168,60,0.35))" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6473}} )
              )
              , React.createElement('div', { style: { display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6475}}
                , [
                  { label: "Discord", href: "https://discord.com/invite/DunazTeMSA", Icon: DiscordIcon },
                  { label: "YouTube", href: "https://youtube.com/@godofpeakfiction", Icon: YouTubeIcon },
                  { label: "TikTok", href: "https://www.tiktok.com/@godofpeakfiction", Icon: TikTokIcon },
                ].map(s => (
                  React.createElement('a', { key: s.label, href: s.href, target: "_blank", rel: "noopener noreferrer" ,
                    style: { display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", fontSize: 11, borderRadius: 999, border: `1px solid ${border}`, color: textMid, fontFamily: headFont, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", transition: "all 0.17s", background: "transparent" },
                    onMouseEnter: e => { e.currentTarget.style.color = text; e.currentTarget.style.borderColor = borderHov; },
                    onMouseLeave: e => { e.currentTarget.style.color = textMid; e.currentTarget.style.borderColor = border; }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6481}}
, React.createElement(s.Icon, { size: 14, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6485}} ), s.label)
                ))
              )
              , React.createElement('div', { style: { textAlign: "center", fontSize: 9, color: textDim, letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6488}}, "The Omniarch · God of Peak Fiction"

              )
            )

          )
        )

        /* ── CHAPTER DETAIL ── */
        , selected && (
          React.createElement('div', { style: { animation: "fadeUp 0.48s ease both" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6498}}
            , React.createElement('div', { style: { position: "relative", marginBottom: 0, overflow: "visible" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6499}}
              , React.createElement('div', { className: "hero-num", style: { fontSize: "clamp(140px, 28vw, 240px)", fontWeight: 900, fontFamily: headFont, color: ghostN, lineHeight: 1, userSelect: "none", pointerEvents: "none", letterSpacing: "-0.06em", marginBottom: -50, paddingLeft: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6500}}
                , selected.num.replace(" & ", "·")
              )
              , React.createElement('div', { style: { position: "relative", paddingLeft: 6, paddingBottom: 20 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6503}}
                , React.createElement('div', { style: { fontSize: 10, color: textDim, letterSpacing: "0.26em", textTransform: "uppercase", marginBottom: 8, fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6504}}, "Part " , selected.num)
                , React.createElement('h2', { style: { margin: 0, fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 700, fontFamily: headFont, color: text, letterSpacing: S ? "0.01em" : "-0.025em", lineHeight: 1.15 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6505}}
                  , selected.title
                )

                , React.createElement('div', { className: "chapter-audio-whisper", style: {
                  opacity: 0.78,
                }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6509}}
                  , React.createElement('div', { style: {
                    fontFamily: headFont,
                    fontSize: "clamp(9px, 1.4vw, 11px)",
                    fontWeight: 700,
                    letterSpacing: "0.20em",
                    textTransform: "uppercase",
                    lineHeight: 1.35,
                    color: audioLoading
                      ? (D ? "rgba(255,232,170,0.92)" : S ? "rgba(82,46,8,0.72)" : "rgba(52,31,8,0.60)")
                      : audioPlaying
                        ? (D ? "rgba(255,244,210,0.86)" : S ? "rgba(64,36,7,0.70)" : "rgba(40,25,8,0.58)")
                        : textDim,
                    textShadow: audioLoading
                      ? (D ? "0 0 18px rgba(216,163,77,0.36)" : "0 0 16px rgba(216,163,77,0.16)")
                      : "none",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6512}}
                    , audioLoading
                      ? "Communing with Heaven…"
                      : audioPlaying
                        ? "Heaven Is Speaking…"
                        : audioPaused
                          ? "Narration Paused"
                          : "Narration Ready"
                  )
                  , React.createElement('div', { style: {
                    marginTop: 4,
                    fontFamily: "'IM Fell English', Georgia, serif",
                    fontSize: "clamp(9px, 1.35vw, 11px)",
                    color: textDim,
                    lineHeight: 1.35,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    opacity: 0.76,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6539}}
                    , essenceStatus()
                  )
                )

                , React.createElement('div', { className: "chapter-audio-hero", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6554}}
                  , React.createElement('div', { style: {
                    display: "flex", alignItems: "center", gap: 9,
                    padding: "8px 10px", borderRadius: 16,
                    border: `1px solid ${border}`,
                    background: D ? "rgba(0,0,0,0.54)" : S ? "rgba(242,223,182,0.72)" : "rgba(255,255,255,0.72)",
                    boxShadow: D ? "0 8px 28px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)" : "0 8px 28px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.70)",
                    backdropFilter: blur,
                    WebkitBackdropFilter: blur,
                    maxWidth: "min(390px, 100%)",
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6555}}
                    , React.createElement('button', { onClick: () => toggleAudio(), disabled: audioLoading, 'aria-label': audioPlaying ? "Pause narration" : audioPaused ? "Resume narration" : "Play narration",
                      style: {
                        minWidth: 86,
                        height: 38,
                        padding: "0 13px",
                        borderRadius: 999,
                        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7,
                        flexShrink: 0,
                        border: `1px solid ${D ? "rgba(255,220,150,0.22)" : S ? "rgba(80,45,8,0.34)" : "rgba(35,20,8,0.26)"}`,
                        background: D
                          ? "linear-gradient(180deg, rgba(255,255,255,0.13), rgba(255,255,255,0.055))"
                          : S
                            ? "linear-gradient(180deg, #6b4310, #3f2407)"
                            : "linear-gradient(180deg, #2f1b08, #171006)",
                        color: D ? "#fff1c8" : "#fff4d6",
                        cursor: audioLoading ? "default" : "pointer",
                        fontFamily: headFont,
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        boxShadow: D
                          ? "0 6px 18px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.10)"
                          : "0 8px 22px rgba(47,27,8,0.22), inset 0 1px 0 rgba(255,255,255,0.10)",
                        opacity: audioLoading ? 0.72 : 1,
                      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6565}}
                      , audioLoading ? (
                        React.createElement(React.Fragment, null
                          , React.createElement('span', { style: { fontSize: 16, lineHeight: 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6593}}, "…")
                          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6594}}, "Summoning")
                        )
                      ) : audioPlaying ? (
                        React.createElement(React.Fragment, null
                          , React.createElement('svg', { width: "14", height: "14", viewBox: "0 0 24 24"   , fill: "currentColor", 'aria-hidden': "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6598}}
                            , React.createElement('rect', { x: "5", y: "4", width: "5", height: "16", rx: "1.6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6599}} )
                            , React.createElement('rect', { x: "14", y: "4", width: "5", height: "16", rx: "1.6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6600}} )
                          )
                          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6602}}, "Pause")
                        )
                      ) : audioPaused ? (
                        React.createElement(React.Fragment, null
                          , React.createElement('svg', { width: "14", height: "14", viewBox: "0 0 24 24"   , fill: "currentColor", 'aria-hidden': "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6606}}
                            , React.createElement('path', { d: "M7 4.8v14.4c0 .9 1 1.45 1.78.98l11.1-7.2a1.15 1.15 0 0 0 0-1.96L8.78 3.82C8 3.35 7 3.9 7 4.8Z"                , __self: this, __source: {fileName: _jsxFileName, lineNumber: 6607}} )
                          )
                          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6609}}, "Resume")
                        )
                      ) : (
                        React.createElement(React.Fragment, null
                          , React.createElement('svg', { width: "14", height: "14", viewBox: "0 0 24 24"   , fill: "currentColor", 'aria-hidden': "true", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6613}}
                            , React.createElement('path', { d: "M7 4.8v14.4c0 .9 1 1.45 1.78.98l11.1-7.2a1.15 1.15 0 0 0 0-1.96L8.78 3.82C8 3.35 7 3.9 7 4.8Z"                , __self: this, __source: {fileName: _jsxFileName, lineNumber: 6614}} )
                          )
                          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6616}}, "Play")
                        )
                      )
                    )
                    , React.createElement('button', { onClick: () => setShowAudioSettingsPage(true),
                      style: {
                        minWidth: 0,
                        flex: 1,
                        background: "transparent",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        textAlign: "left",
                        color: text,
                        fontFamily: headFont,
                      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6620}}
                      , React.createElement('div', { style: { fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 2 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6632}}, "Narration"

                      )
                      , React.createElement('div', { style: { fontSize: 12, lineHeight: 1.25, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6635}}
                        , getVoiceDisplayName(voice), " · "  , speechRate, "x"
                      )
                    )
                  )
                )

                /* Divider */
                , React.createElement('div', { style: { marginTop: 20, height: 1, background: D ? `linear-gradient(90deg, ${accentLine} 0%, rgba(255,255,255,0.06) 50%, transparent 80%)` : `linear-gradient(90deg, ${accentLine} 0%, transparent 70%)` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6643}} )
              )
            )

            , React.createElement('div', { ref: chapterCanvasRef, style: { ...sq(26), padding: readerCardPadding, marginBottom: 16, position: "relative" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6647}}

              , React.createElement('div', { style: {
                maxWidth: readerTextMaxWidth,
                margin: "0 auto",
                fontSize: readerSettings.fontSize,
                color: text,
                lineHeight: readerSettings.lineHeight,
                fontFamily: bodyFont,
                letterSpacing: "0.008em",
                wordSpacing: `${readerSentenceGap}em`,
                textAlign: readerSettings.justify ? "justify" : "left",
                textWrap: "pretty",
                touchAction: "pan-y"
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6649}}
                , renderBodyWithHighlight()
              )
            )

            , React.createElement('div', { style: { ...sq(22), padding: "14px 16px", marginBottom: 16 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6666}}
              , React.createElement('div', { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6667}}
                , React.createElement('button', {
                  onClick: () => prevChapter && select(prevChapter),
                  disabled: !prevChapter,
                  style: {
                    minHeight: 58,
                    padding: "10px 12px",
                    borderRadius: 14,
                    border: `1px solid ${prevChapter ? border : "transparent"}`,
                    background: prevChapter ? (D ? "rgba(255,255,255,0.055)" : S ? "rgba(139,94,26,0.10)" : "rgba(0,0,0,0.035)") : "transparent",
                    color: prevChapter ? text : textDim,
                    opacity: prevChapter ? 1 : 0.45,
                    cursor: prevChapter ? "pointer" : "default",
                    textAlign: "left",
                    fontFamily: headFont,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6668}}

                  , React.createElement('div', { style: { fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6684}}, "← Previous" )
                  , React.createElement('div', { style: { fontSize: 12, lineHeight: 1.3, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6685}}
                    , prevChapter ? `Part ${prevChapter.num}: ${prevChapter.title}` : "Beginning of archive"
                  )
                )

                , React.createElement('button', {
                  onClick: () => nextChapter && select(nextChapter),
                  disabled: !nextChapter,
                  style: {
                    minHeight: 58,
                    padding: "10px 12px",
                    borderRadius: 14,
                    border: `1px solid ${nextChapter ? border : "transparent"}`,
                    background: nextChapter ? (D ? "rgba(255,255,255,0.075)" : S ? "rgba(139,94,26,0.14)" : "rgba(0,0,0,0.055)") : "transparent",
                    color: nextChapter ? text : textDim,
                    opacity: nextChapter ? 1 : 0.45,
                    cursor: nextChapter ? "pointer" : "default",
                    textAlign: "right",
                    fontFamily: headFont,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6690}}

                  , React.createElement('div', { style: { fontSize: 9, color: textDim, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 5 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6706}}, "Next →" )
                  , React.createElement('div', { style: { fontSize: 12, lineHeight: 1.3, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6707}}
                    , nextChapter ? `Part ${nextChapter.num}: ${nextChapter.title}` : "End of archive"
                  )
                )
              )
            )

            , React.createElement('div', { style: { ...sq(26), padding: "26px 30px" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6714}}
              , React.createElement('div', { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6715}}
                , React.createElement('div', { style: { flex: 1, height: 1, background: `linear-gradient(90deg, transparent, ${border} 50%)` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6716}} )
                , React.createElement('span', { style: { fontSize: 16, color: textDim, letterSpacing: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6717}}, "· · ·"  )
                , React.createElement('div', { style: { flex: 1, height: 1, background: `linear-gradient(90deg, ${border} 50%, transparent)` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6718}} )
              )
              , React.createElement('div', { style: { fontSize: 9, color: textDim, letterSpacing: "0.28em", textTransform: "uppercase", marginBottom: 6, textAlign: "center", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6720}}, "Discuss this chapter"  )
              , React.createElement('div', { style: { fontSize: 10, color: textDim, textAlign: "center", marginBottom: 14, fontFamily: "'IM Fell English', Georgia, serif", fontStyle: "italic" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6721}}
                , essenceStatus()
              )
              , React.createElement('div', { style: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6724}}
                , ["What does this reveal about human nature?","What's the hidden cultivation insight?","How does this connect to Fang Yuan?","Why does this hit so hard?"].map(q => (
                  React.createElement('button', { key: q, onClick: () => askAI(q), className: "prompt-btn", style: { padding: "6px 14px", fontSize: 11, background: "transparent", border: `1px solid ${border}`, color: textMid, borderRadius: 999, cursor: "pointer", fontFamily: headFont, transition: "all 0.17s" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6726}}, q)
                ))
              )
              , React.createElement('div', { style: { display: "flex", gap: 8, alignItems: "stretch" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6729}}
                , React.createElement('input', { ref: customRef,
                  placeholder: "Ask anything about this chapter…"    ,
                  style: { flex: 1, minWidth: 0, background: inputBg, border: `1px solid ${border}`, color: text, padding: "10px 14px", fontSize: 13, borderRadius: 14, outline: "none", fontFamily: bodyFont, transition: "border-color 0.15s" },
                  onFocus: e => e.target.style.borderColor = borderHov,
                  onBlur: e => e.target.style.borderColor = border,
                  onKeyDown: e => { if (e.key === "Enter" && e.target.value.trim()) { askAI(e.target.value); e.target.value = ""; }}, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6730}}
                )
                , React.createElement('button', {
                  onClick: () => { if (_optionalChain([customRef, 'access', _140 => _140.current, 'optionalAccess', _141 => _141.value, 'access', _142 => _142.trim, 'call', _143 => _143()])) { askAI(customRef.current.value); customRef.current.value = ""; }},
                  style: { flexShrink: 0, padding: "10px 22px", background: D ? "rgba(255,255,255,0.07)" : S ? "rgba(101,66,20,0.12)" : "rgba(0,0,0,0.07)", border: `1px solid ${border}`, color: text, borderRadius: 14, cursor: "pointer", fontFamily: headFont, fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", transition: "all 0.17s", whiteSpace: "nowrap" },
                  onMouseEnter: e => { e.currentTarget.style.background = D ? "rgba(255,255,255,0.14)" : S ? "rgba(101,66,20,0.22)" : "rgba(0,0,0,0.12)"; e.currentTarget.style.borderColor = borderHov; },
                  onMouseLeave: e => { e.currentTarget.style.background = D ? "rgba(255,255,255,0.07)" : S ? "rgba(101,66,20,0.12)" : "rgba(0,0,0,0.07)"; e.currentTarget.style.borderColor = border; }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6737}}
, "Ask Ren Zu"  )
              )
              , (aiLoading || aiResponse) && (
                React.createElement('div', { ref: aiRef, className: "ai-appear", style: { marginTop: 18, background: D ? "rgba(0,0,0,0.92)" : S ? "rgba(196,155,70,0.30)" : "rgba(253,252,249,0.82)", border: `1px solid ${border}`, borderRadius: 20, padding: "22px 24px", backdropFilter: blur, WebkitBackdropFilter: blur }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6745}}
                  , aiQuestion && (
                    React.createElement('div', { style: { fontSize: 11, color: textDim, marginBottom: 14, fontStyle: "italic", fontFamily: bodyFont, borderBottom: `1px solid ${border}`, paddingBottom: 12, display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6747}}
                      , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6748}}, "\"", aiQuestion, "\"")
                      , React.createElement('span', { style: { fontSize:8, letterSpacing:"0.18em", textTransform:"uppercase", opacity:0.5, whiteSpace:"nowrap", paddingTop:2 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6749}}, "Ask Ren Zu"  )
                    )
                  )
                  , aiLoading ? (
                    React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 6753}}
                      , [72, 88, 58].map((w, i) => (
                        React.createElement('div', { key: i, style: { height: 11, borderRadius: 6, marginBottom: 10, width: `${w}%`, background: `linear-gradient(90deg, ${border} 25%, ${borderHov} 50%, ${border} 75%)`, backgroundSize: "600px 100%", animation: `shimmer 1.5s ${i*0.18}s infinite` }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6755}} )
                      ))
                    )
                  ) : (
                    React.createElement(Typewriter, { text: aiResponse, color: text, streaming: aiStreaming, font: bodyFont, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6759}} )
                  )
                )
              )
            )

            /* ── SOCIAL LINKS (also shown on reading pages) ── */
            , React.createElement('div', { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 7, marginTop: 28, paddingBottom: 8 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6766}}
              , React.createElement('div', { style: { display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 6 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6767}}
                , React.createElement('img', { src: IMG_LOGO, alt: "The Omniarch" , style: { width: 75, height: 75, borderRadius: "50%", objectFit: "cover", border: "1px solid rgba(216, 163, 77, 0.35)", filter: "drop-shadow(0 6px 20px rgba(212,168,60,0.30))", opacity: D ? 0.9 : 1 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6768}} )
              )
              , React.createElement('div', { style: { display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6770}}
                , [
                  { label: "Discord", href: "https://discord.com/invite/DunazTeMSA", Icon: DiscordIcon },
                  { label: "YouTube", href: "https://youtube.com/@godofpeakfiction", Icon: YouTubeIcon },
                  { label: "TikTok", href: "https://www.tiktok.com/@godofpeakfiction", Icon: TikTokIcon },
                ].map(s => (
                  React.createElement('a', { key: s.label, href: s.href, target: "_blank", rel: "noopener noreferrer" ,
                    style: { display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", fontSize: 11, borderRadius: 999, border: `1px solid ${border}`, color: textMid, fontFamily: headFont, letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none", transition: "all 0.17s", background: "transparent" },
                    onMouseEnter: e => { e.currentTarget.style.color = text; e.currentTarget.style.borderColor = borderHov; },
                    onMouseLeave: e => { e.currentTarget.style.color = textMid; e.currentTarget.style.borderColor = border; }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6776}}
, React.createElement(s.Icon, { size: 14, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6780}} ), s.label)
                ))
              )
              , React.createElement('div', { style: { textAlign: "center", fontSize: 9, color: textDim, letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: headFont }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6783}}, "The Omniarch · God of Peak Fiction"

              )
            )

          )
        )
      )

      /* ── Selection action bar — fixed to bottom, triggered by long press.
          Rendered at the top level (outside the maxWidth content wrapper and
          outside the fadeUp-animated chapter container) so that no ancestor's
          transform/animation can ever turn into a containing block for this
          position:fixed element and trap it off-screen. ── */
      , selectionMenu && (
        React.createElement('div', {
          onClick: () => { setSelectionMenu(null); setTappedSentenceIdx(-1); },
          onPointerDown: e => { e.stopPropagation(); },
          style: {
            position: "fixed",
            inset: 0,
            zIndex: 9998,
            background: "transparent",
            WebkitTapHighlightColor: "transparent",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6798}}
        )
      )

      , selectionMenu && (
        React.createElement('div', { id: "sel-menu-popup", onPointerDown: e => e.stopPropagation(), onClick: e => e.stopPropagation(), style: {
          position: "fixed",
          top: selectionMenuTop,
          left: selectionMenuLeft,
          right: "auto",
          bottom: "auto",
          margin: 0,
          width: "min(226px, calc(100vw - 22px))",
          maxWidth: "min(226px, calc(100vw - 22px))",
          zIndex: 9999,
          display: "grid",
          gridTemplateColumns: "1fr",
          overflow: "hidden",
          justifyContent: "stretch",
          gap: 2,
          background: D ? "rgba(18,18,22,0.98)" : S ? "rgba(242,223,182,0.98)" : "rgba(255,250,240,0.98)",
          border: `1px solid ${D ? "rgba(255,255,255,0.14)" : S ? "rgba(120,80,20,0.36)" : "rgba(70,45,14,0.16)"}`,
          borderRadius: 14,
          padding: "6px",
          boxShadow: D ? "0 8px 40px rgba(0,0,0,0.55), 0 2px 10px rgba(0,0,0,0.35)" : "0 10px 34px rgba(40,24,8,0.18), inset 0 1px 0 rgba(255,255,255,0.75)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          transform: "translateX(-50%)",
          animation: "fadeUp 0.18s ease",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6812}}
          , [
            {
              icon: "⏮",
              label: "From Start",
              action: () => { readFromHere(0); }
            },
            {
              icon: "▶",
              label: "Read Here",
              action: () => readFromHere(selectionMenu.sentenceIdx)
            },
            {
              icon: "◉",
              label: "Read This",
              action: () => readSelection(selectionMenu.text, selectionMenu.sentenceIdx)
            },
            {
              icon: "✦",
              label: "Ask Ren Zu",
              action: () => {
                const text = selectionMenu.text;
                setSelectionMenu(null); setTappedSentenceIdx(-1);
                askAI(text);
              }
            },
            {
              icon: sentenceBookmarkFor(selected, selectionMenu.sentenceIdx) ? "★" : "☆",
              label: sentenceBookmarkFor(selected, selectionMenu.sentenceIdx) ? "Saved" : "Bookmark",
              action: () => bookmarkSentence(selectionMenu.text, selectionMenu.sentenceIdx)
            },
            {
              icon: highlightFor(selected, selectionMenu.sentenceIdx) ? "◩" : "▣",
              label: highlightFor(selected, selectionMenu.sentenceIdx) ? "Unhighlight" : "Highlight",
              action: () => toggleHighlight(selectionMenu.text, selectionMenu.sentenceIdx)
            },
            {
              icon: noteFor(selected, selectionMenu.sentenceIdx) ? "✎" : "＋",
              label: noteFor(selected, selectionMenu.sentenceIdx) ? "Edit Note" : "Note",
              action: () => addNote(selectionMenu.text, selectionMenu.sentenceIdx)
            },
            {
              icon: "↗",
              label: "Share",
              action: () => shareQuote(selectionMenu.text)
            },
            {
              icon: "📋",
              label: "Copy",
              action: () => {
                _optionalChain([navigator, 'access', _144 => _144.clipboard, 'optionalAccess', _145 => _145.writeText, 'call', _146 => _146(selectionMenu.text + "\n\n— The Legends of Ren Zu (Reverend Insanity · Gu Zhen Ren)"), 'access', _147 => _147.catch, 'call', _148 => _148(() => {})]);
                setSelectionMenu(null); setTappedSentenceIdx(-1);
              }
            },
          ].map(({ icon, label, action }) => (
            React.createElement('button', { key: label,
              onPointerDown: e => { e.stopPropagation(); },
              onTouchStart: e => { e.stopPropagation(); },
              onClick: e => { e.stopPropagation(); e.preventDefault(); action(); },
              style: {
                background: "transparent", border: "none", cursor: "pointer",
                color: D ? "rgba(255,255,255,0.90)" : S ? "rgba(42,21,2,0.88)" : "rgba(30,18,7,0.88)", fontFamily: headFont,
                padding: "8px 10px", borderRadius: 10,
                display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "flex-start", gap: 9,
                minWidth: 0,
                width: "100%",
                touchAction: "manipulation",
                transition: "background 0.12s, color 0.12s",
                WebkitTapHighlightColor: "transparent",
              },
              onMouseEnter: e => e.currentTarget.style.background = D ? "rgba(255,255,255,0.10)" : S ? "rgba(139,94,26,0.12)" : "rgba(0,0,0,0.06)",
              onMouseLeave: e => e.currentTarget.style.background = "transparent", __self: this, __source: {fileName: _jsxFileName, lineNumber: 6891}}

              , React.createElement('span', { style: { fontSize: 14, lineHeight: 1, width: 18, textAlign: "center", flexShrink: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6909}}, icon)
              , React.createElement('span', { style: { fontSize: 9, opacity: 0.82, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6910}}, label)
            )
          ))
        )
      )

      , React.createElement(HelpFaqModal, {
        open: showHelp,
        onClose: () => { setShowHelp(false); setShowSettingsHub(true); },
        D: D,
        S: S, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6916}}
      )

      , React.createElement(LegalTrustModal, {
        open: showLegal,
        onClose: () => { setShowLegal(false); setShowSettingsHub(true); },
        D: D,
        S: S, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6923}}
      )

      , React.createElement(SettingsHubModal, {
        open: showSettingsHub,
        onClose: () => setShowSettingsHub(false),
        D: D,
        S: S,
        onReader: () => { setShowSettingsHub(false); setShowReaderSettingsPage(true); },
        onAudio: () => { setShowSettingsHub(false); setShowAudioSettingsPage(true); },
        onHelp: () => { setShowSettingsHub(false); setShowHelp(true); },
        onLegal: () => { setShowSettingsHub(false); setShowLegal(true); }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6930}}
      )

      , React.createElement(SavedHubModal, {
        open: showSavedHub,
        onClose: () => setShowSavedHub(false),
        D: D,
        S: S,
        bookmarksCount: bookmarks.length,
        annotationsCount: annotations.length,
        onBookmarks: () => { setShowSavedHub(false); setShowBookmarks(true); },
        onAnnotations: () => { setShowSavedHub(false); setShowAnnotations(true); }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6941}}
      )

      , React.createElement(ReaderSettingsModal, {
        open: showReaderSettingsPage,
        onClose: () => { setShowReaderSettingsPage(false); setShowSettingsHub(true); },
        D: D,
        S: S,
        settings: readerSettings,
        onUpdate: updateReaderSetting,
        onReset: resetReaderSettings, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6952}}
      )

      , React.createElement(AudioSettingsModal, {
        open: showAudioSettingsPage,
        onClose: () => { setShowAudioSettingsPage(false); setShowSettingsHub(true); },
        D: D,
        S: S,
        voice: voice,
        speechRate: speechRate,
        accentRegion: accentRegion,
        onAccentRegion: setAccentRegion,
        onVoice: switchVoice,
        onRate: (rate) => { setSpeechRate(rate); speechRateRef.current = rate; }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6962}}
      )

      , guDiscoveryToast && (
        React.createElement('div', { style: {
          position: "fixed",
          right: "max(16px, env(safe-area-inset-right, 16px))",
          bottom: "max(86px, calc(env(safe-area-inset-bottom, 0px) + 86px))",
          zIndex: 10030,
          display: "flex",
          alignItems: "center",
          gap: 10,
          maxWidth: "min(340px, calc(100vw - 28px))",
          padding: "12px 14px",
          borderRadius: 18,
          border: `1px solid ${D ? "rgba(255,220,150,0.24)" : S ? "rgba(120,80,20,0.42)" : "rgba(80,45,12,0.18)"}`,
          background: D ? "rgba(10,8,12,0.96)" : S ? "rgba(242,223,182,0.97)" : "rgba(255,250,240,0.98)",
          boxShadow: D ? "0 14px 44px rgba(0,0,0,0.65)" : "0 14px 44px rgba(50,30,8,0.18)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          animation: "fadeUp 0.25s ease both",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6976}}
          , guDiscoveryToast.mode !== "trace" && (
            React.createElement('div', { style: {
              width: 38,
              height: 38,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              fontFamily: headFont,
              fontSize: 21,
              color: guDiscoveryToast.first.tier === "venerable" ? "#ffd36a" : guDiscoveryToast.first.tier === "gu_immortal" ? "#62e8ff" : "#d8a34d",
              border: "1px solid currentColor",
              boxShadow: "0 0 18px currentColor",
              background: D ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.035)",
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 6995}}, guDiscoveryToast.first.symbol)
          )
          , React.createElement('div', { style: { minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7011}}
            , React.createElement('div', { style: { fontFamily: guDiscoveryToast.mode === "trace" ? "'IM Fell English', Georgia, serif" : headFont, fontSize: guDiscoveryToast.mode === "trace" ? 12.5 : 12, color: text, lineHeight: 1.25, fontStyle: guDiscoveryToast.mode === "trace" ? "italic" : "normal" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7012}}
              , guDiscoveryToast.mode === "trace" ? `${guDiscoveryToast.first.name} trace perceived` : `${guDiscoveryToast.first.name} refined${guDiscoveryToast.count > 1 ? ` +${guDiscoveryToast.count - 1}` : ""}`
            )
            , React.createElement('div', { style: { fontSize: 10.5, color: textDim, marginTop: 3, fontFamily: "'IM Fell English', Georgia, serif", fontStyle: guDiscoveryToast.mode === "trace" ? "italic" : "normal" }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7015}}, guDiscoveryToast.mode === "trace" ? `Your realm is beneath it. Requires ${requiredRealmLabel(guDiscoveryToast.first)}.` : "Added to Codex")
          )
        )
      )

      , React.createElement(NoteEditorModal, {
        open: !!noteEditor,
        data: noteEditor,
        D: D,
        S: S,
        saving: annotationBusy,
        onClose: () => { setNoteEditor(null); setTappedSentenceIdx(-1); },
        onSave: saveNoteFromEditor,
        onDelete: deleteNoteFromEditor, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7020}}
      )

      /* ── Treasure Yellow Heaven — cultivation billing modal ── */
      , showTreasure && (
        React.createElement(TreasureYellowHeaven, {
          open: showTreasure,
          onClose: () => setShowTreasure(false),
          onUnlock: unlockAudio,
          deviceId: deviceId,
          D: D,
          S: S,
          getAuthHeaders: getAuthHeaders,
          currentTier: tier, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7033}}
        )
      )

      /* ── Profile modal — realm, username, essence balance ── */
      , showProfile && (
        React.createElement(ProfileModal, {
          open: showProfile,
          onClose: () => setShowProfile(false),
          D: D,
          S: S,
          deviceId: deviceId,
          username: userName,
          email: userEmail,
          tier: getProfilePreviewTier() || tier,
          tierName: getTierName(getProfilePreviewTier() || tier),
          tierIcon: getTierIcon(getProfilePreviewTier() || tier),
          essenceStatus: essenceStatus,
          accountMode: accountMode,
          readingProgress: readingProgress,
          totalEntries: TAGGED.length,
          codexCount: isProfilePreviewComplete() ? GU_POOL_ORDERED.length : (Array.isArray(collectedGu) ? collectedGu.filter(g => codexIsEffectivelyRefined(g, getProfilePreviewTier() || tier) && _optionalChain([GU_BY_ID, 'access', _149 => _149[g.id], 'optionalAccess', _150 => _150.tier]) !== "hold").length : 0),
          totalGu: GU_POOL_ORDERED.length,
          onSave: saveProfile,
          onBindAccount: bindProfileToEmail,
          onSignOut: signOutProfileAccount,
          onContinueReading: continueReading,
          onResetReadingProgress: resetReadingProgress,
          onOpenCodex: () => { setShowProfile(false); setShowCodex(true); },
          onOpenHall: () => { setShowProfile(false); setShowHall(true); },
          bookmarks: bookmarks,
          onOpenBookmarks: () => { setShowProfile(false); setShowBookmarks(true); },
          annotations: annotations,
          onOpenHighlights: () => { setShowProfile(false); setShowHighlights(true); },
          onOpenNotes: () => { setShowProfile(false); setShowNotes(true); }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7047}}
        )
      )

      , showHall && (
        React.createElement(HallOfVenerablesModal, {
          open: showHall,
          onClose: () => setShowHall(false),
          D: D,
          S: S,
          username: userName,
          email: userEmail,
          deviceId: deviceId,
          tier: getProfilePreviewTier() || tier,
          tierName: getTierName(getProfilePreviewTier() || tier),
          codexCount: isProfilePreviewComplete() ? GU_POOL_ORDERED.length : (Array.isArray(collectedGu) ? collectedGu.filter(g => codexIsEffectivelyRefined(g, getProfilePreviewTier() || tier) && _optionalChain([GU_BY_ID, 'access', _151 => _151[g.id], 'optionalAccess', _152 => _152.tier]) !== "hold").length : 0),
          totalGu: GU_POOL_ORDERED.length,
          accountMode: accountMode,
          getAuthHeaders: getAuthHeaders, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7080}}
        )
      )

      /* ── Payment fallback recovery modal — shows code after redirect if email delays ── */
      , paymentReturn.visible && (
        React.createElement(PaymentRecoveryModal, {
          data: paymentReturn,
          onClose: closePaymentReturn,
          onRedeem: redeemRecoveredCode,
          onRetry: () => lookupPaymentCode(paymentReturn.txRef, paymentReturn.status || "successful", paymentReturn.transactionId || "", 0),
          D: D,
          S: S, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7099}}
        )
      )

      , showHighlights && (
        React.createElement(AnnotationsModal, {
          open: showHighlights,
          onClose: () => setShowHighlights(false),
          D: D,
          S: S,
          annotations: annotations,
          onOpenAnnotation: openAnnotation,
          onDeleteAnnotation: deleteAnnotation,
          mode: "highlights", __self: this, __source: {fileName: _jsxFileName, lineNumber: 7110}}
        )
      )

      , showNotes && (
        React.createElement(AnnotationsModal, {
          open: showNotes,
          onClose: () => setShowNotes(false),
          D: D,
          S: S,
          annotations: annotations,
          onOpenAnnotation: openAnnotation,
          onDeleteAnnotation: deleteAnnotation,
          mode: "notes", __self: this, __source: {fileName: _jsxFileName, lineNumber: 7123}}
        )
      )

      , showBookmarks && (
        React.createElement(BookmarksModal, {
          open: showBookmarks,
          onClose: () => setShowBookmarks(false),
          D: D,
          S: S,
          bookmarks: bookmarks,
          onOpenBookmark: openBookmark,
          onDeleteBookmark: deleteBookmark, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7136}}
        )
      )

      , showCodex && (
        React.createElement(CodexModal, {
          open: showCodex,
          onClose: () => setShowCodex(false),
          D: D,
          S: S,
          collectedGu: collectedGu,
          accountMode: accountMode,
          currentTier: tier,
          onSignIn: () => { setShowCodex(false); openGateOfFate(); }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7148}}
        )
      )


      /* ── Ascension preview: localhost, or live URL with ?realmPreview=1 / #realm-preview. No hidden tap zone. ── */
      , ((typeof window !== "undefined") && (
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1" ||
        window.location.search.includes("realmPreview=1") ||
        window.location.hash.includes("realm-preview")
      )) && (
        React.createElement('div', { style: {
          position: "fixed", bottom: 16, left: 16, zIndex: 99999,
          display: "flex", gap: 8, background: "rgba(0,0,0,0.85)",
          padding: "10px 12px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.18)",
          alignItems: "center",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7168}}
          , React.createElement('span', { style: { color: "rgba(255,255,255,0.5)", fontSize: 11, alignSelf: "center", marginRight: 4 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7174}}, "preview:"

          )
          , ["gu_master", "gu_immortal", "venerable"].map((t) => (
            React.createElement('button', {
              key: t,
              onClick: () => previewUnlockSequence(t),
              style: {
                fontSize: 11, padding: "6px 10px", borderRadius: 6,
                border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,255,255,0.08)",
                color: "#fff", cursor: "pointer",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7178}}

              , t.replace("_", " ")
            )
          ))
          , ["ready", "pending", "failed"].map((m) => (
            React.createElement('button', {
              key: `pay-${m}`,
              onClick: () => previewPaymentRecovery(m),
              style: {
                fontSize: 11, padding: "6px 10px", borderRadius: 6,
                border: "1px solid rgba(255,255,255,0.2)", background: "rgba(255,200,120,0.10)",
                color: "#fff", cursor: "pointer",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7191}}
, "pay "
               , m
            )
          ))
        )
      )

      /* ── Realm Ascension Lite overlay ── */
      , ascensionTier && React.createElement(AscensionOverlay, { tier: ascensionTier, onClose: closeAscension, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7207}} )

      /* ── Gu Award Toast — shows what was just refined ── */
      , !ascensionTier && awardedGu && awardedGu.length > 0 && (
        React.createElement('div', { style: {
          position: "fixed", top: 96, left: 0, right: 0,
          margin: "0 auto", width: "fit-content", maxWidth: "min(380px, 92vw)",
          zIndex: 10050,
          background: "linear-gradient(180deg, rgba(20,15,30,0.97), rgba(10,8,20,0.97))",
          border: "1px solid rgba(255,220,120,0.55)",
          borderRadius: 16, padding: "14px 20px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.7), 0 0 28px rgba(255,220,120,0.35), inset 0 1px 0 rgba(255,220,150,0.2)",
          display: "flex", flexDirection: "column", gap: 10,
          animation: "fadeUp 0.5s ease both",
        }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7211}}
          , React.createElement('div', { style: {
            fontFamily: "Metamorphous, Georgia, serif",
            fontSize: 10, color: "rgba(255,220,150,0.85)",
            letterSpacing: "0.25em", textTransform: "uppercase",
            textAlign: "center", paddingBottom: 8,
            borderBottom: "1px solid rgba(255,220,150,0.2)",
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7222}}, "✦ Gu Refined ✦"

          )
          , awardedGu.map(g => {
            const tierColor = g.tier === "venerable" ? "#ffd36a" :
                              g.tier === "gu_immortal" ? "#62e8ff" : "#d8a34d";
            return (
              React.createElement('div', { key: g.id, style: {
                display: "flex", alignItems: "center", gap: 12,
                fontFamily: "Metamorphous, Georgia, serif",
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7235}}
                , React.createElement('div', { style: {
                  width: 36, height: 36, borderRadius: 10,
                  background: "rgba(0,0,0,0.4)",
                  border: `1px solid ${tierColor}66`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 20, color: tierColor, fontWeight: 700,
                  textShadow: `0 0 12px ${tierColor}, 0 0 24px ${tierColor}88`,
                  boxShadow: `inset 0 0 12px ${tierColor}33`,
                }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7239}}
                  , g.symbol
                )
                , React.createElement('div', { style: { flex: 1, minWidth: 0 }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7250}}
                  , React.createElement('div', { style: {
                    fontSize: 13, color: "#fff", fontWeight: 600,
                    display: "flex", alignItems: "center", gap: 6,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7251}}
                    , g.name
                    , g.isMain && (
                      React.createElement('span', { style: {
                        fontSize: 7, color: tierColor,
                        padding: "2px 6px", borderRadius: 4,
                        border: `1px solid ${tierColor}88`,
                        letterSpacing: "0.12em", fontWeight: 700,
                      }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7257}}, "PATH GU" )
                    )
                  )
                  , React.createElement('div', { style: {
                    fontSize: 10, color: "rgba(255,255,255,0.55)",
                    fontStyle: "italic", fontFamily: "'IM Fell English', Georgia, serif",
                    lineHeight: 1.4, marginTop: 2,
                  }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 7265}}, "\""
                    , g.lore, "\""
                  )
                )
              )
            );
          })
        )
      )
    )
  );
}


    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(React.createElement(RenZuReader));
    // Tell the intro shell the app is on screen: a tap before this point waits for
    // this event instead of revealing an empty page.
    try {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          window.dispatchEvent(new Event('renzu-app-ready'));
        });
      });
    } catch (_) {}