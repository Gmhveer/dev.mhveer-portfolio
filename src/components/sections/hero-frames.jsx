import { useEffect, useRef } from "react";
import { useMotionValueEvent } from "motion/react";

/**
 * Scroll-scrubbed image sequence: draws one of FRAME_COUNT stills onto a canvas
 * according to `progress` (a 0–1 MotionValue).
 *
 * - Frames load in the background (a coarse pass first, then the gaps), and until
 *   the exact frame has arrived the nearest loaded one is drawn, so scrubbing never
 *   shows a blank canvas.
 * - Wide screens: the clip covers the viewport. Narrow screens: it fills the top
 *   ~58% and fades into the backdrop colour, leaving room for text below.
 * - The crop follows the subject (FOCUS), so on phones they stay centred while
 *   they turn and step towards the middle of the shot.
 */

export const FRAME_COUNT = 120;
const FW = 1920; // clip aspect (both frame sets are 16:9)
const FH = 1080;
// phones/tablets get a 1280-wide set: about half the bytes and decode work per frame
const frameSrc = (i, small) =>
  `${import.meta.env.BASE_URL}frames/${small ? "hero-sm" : "hero"}/${String(i + 1).padStart(4, "0")}.webp`;

// subject's horizontal centre across the clip: [frame index, fraction of frame width]
const FOCUS = [
  [0, 0.71],
  [25, 0.64],
  [45, 0.61],
  [60, 0.52],
  [FRAME_COUNT - 1, 0.51],
];

function focusAt(f) {
  for (let k = 1; k < FOCUS.length; k++) {
    const [f1, u1] = FOCUS[k];
    if (f <= f1) {
      const [f0, u0] = FOCUS[k - 1];
      return u0 + ((u1 - u0) * (f - f0)) / (f1 - f0);
    }
  }
  return FOCUS[FOCUS.length - 1][1];
}

// load order: every 8th frame first (scrubbing feels complete sooner), then the rest
function loadOrder() {
  const coarse = [];
  const fine = [];
  for (let i = 0; i < FRAME_COUNT; i++) (i % 8 === 0 ? coarse : fine).push(i);
  return [...new Set([...coarse, FRAME_COUNT - 1, ...fine])];
}

export function HeroFrames({ progress, onBackground, className }) {
  const canvasRef = useRef(null);
  const s = useRef({
    frames: [], // HTMLImageElement once loaded
    shown: -1,
    bg: [230, 218, 200],
    w: 0,
    h: 0,
    dpr: 1,
  });

  const targetIndex = () =>
    Math.round(Math.min(Math.max(progress.get(), 0), 1) * (FRAME_COUNT - 1));

  const draw = (force = false) => {
    const st = s.current;
    const canvas = canvasRef.current;
    if (!canvas || !st.w) return;

    // nearest decoded frame to the one we want
    const target = targetIndex();
    let idx = -1;
    for (let d = 0; d < FRAME_COUNT && idx < 0; d++) {
      if (st.frames[target - d]) idx = target - d;
      else if (st.frames[target + d]) idx = target + d;
    }
    if (idx < 0 || (idx === st.shown && !force)) return;
    st.shown = idx;

    const { w, h, dpr, bg } = st;
    const ctx = canvas.getContext("2d");
    const fit = w < 1024 ? 0.58 : 1; // share of the viewport height the clip must fill
    const scale = Math.max(w / FW, (h * fit) / FH);
    const dw = FW * scale;
    const dh = FH * scale;
    const dx = Math.min(0, Math.max(w - dw, w / 2 - focusAt(idx) * dw));
    const dy = dh >= h ? (h - dh) * 0.25 : 0; // overflow: keep the head in shot

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = `rgb(${bg})`;
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(st.frames[idx], dx, dy, dw, dh);

    if (dh < h) {
      // fade the bottom of the clip into the backdrop that holds the text
      const top = dh * 0.5;
      const g = ctx.createLinearGradient(0, top, 0, dh);
      g.addColorStop(0, `rgba(${bg},0)`);
      g.addColorStop(1, `rgb(${bg})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, top, w, dh - top + 1);
    }
  };

  useMotionValueEvent(progress, "change", () => draw());

  // keep the backing store matched to the element's size and pixel ratio
  useEffect(() => {
    const canvas = canvasRef.current;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const st = s.current;
      st.w = width;
      st.h = height;
      st.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * st.dpr);
      canvas.height = Math.round(height * st.dpr);
      draw(true);
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  // fetch every frame
  useEffect(() => {
    let cancelled = false;
    const st = s.current;
    const small = window.innerWidth < 1024;

    for (const i of loadOrder()) {
      const img = new Image();
      if (i === 0) img.fetchPriority = "high";
      // `load`, not decode(): forcing every frame decoded would pin ~8 MB of pixels
      // per frame (~1 GB in all). Loaded-but-compressed frames are decoded on draw and
      // the browser's decode cache keeps the recently shown ones.
      img.onload = () => {
        if (cancelled) return;
        st.frames[i] = img;
        if (i === 0) {
          // backdrop colour sampled from the clip's own background, so fills blend in
          const c = document.createElement("canvas");
          c.width = c.height = 1;
          const g = c.getContext("2d", { willReadFrequently: true });
          g.drawImage(
            img,
            img.naturalWidth * 0.16,
            img.naturalHeight * 0.86,
            24,
            24,
            0,
            0,
            1,
            1,
          );
          st.bg = [...g.getImageData(0, 0, 1, 1).data.slice(0, 3)];
          onBackground?.(`rgb(${st.bg})`);
        }
        // redraw only if this frame is closer to what should be on screen
        const t = targetIndex();
        if (st.shown < 0 || Math.abs(i - t) < Math.abs(st.shown - t))
          draw(true);
      };
      img.src = frameSrc(i, small);
    }
    return () => {
      cancelled = true;
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
