import { motion } from "motion/react";

/*
 * Glossy, softly shaded icons for the process steps (drawn as SVG so they stay
 * crisp and weigh nothing). Shared palette: cream paper, brand orange, deep brown.
 */

const BROWN = "#4a2410";
const BROWN_DARK = "#2e1508";

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-orange`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffb25e" />
        <stop offset="0.5" stopColor="#ff7a1a" />
        <stop offset="1" stopColor="#e2500a" />
      </linearGradient>
      <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#f6e6d6" />
      </linearGradient>
      <linearGradient id={`${id}-brown`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7a3d18" />
        <stop offset="1" stopColor={BROWN_DARK} />
      </linearGradient>
    </defs>
  );
}

/** 01 Discover — a brief under a magnifying glass. */
export function DiscoverIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <Defs id="disc" />
      <g transform="rotate(-6 46 48)">
        <rect x="16" y="20" width="54" height="62" rx="7" fill="url(#disc-paper)" stroke="#e8cdb4" strokeWidth="1.5" />
        <rect x="16" y="20" width="54" height="10" rx="5" fill="#ffd9b8" />
        {[40, 50, 60, 70].map((y, i) => (
          <g key={y}>
            <circle cx="25" cy={y} r="2.4" fill={BROWN} />
            <rect x="31" y={y - 2} width={i % 2 ? 22 : 30} height="4" rx="2" fill="#b98a6a" />
          </g>
        ))}
      </g>
      {/* magnifier: the glass sweeps gently */}
      <motion.g
        animate={{ x: [0, -4, 2, 0], y: [0, 3, -2, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect x="68" y="64" width="9" height="26" rx="4.5" transform="rotate(-45 72 77)" fill="url(#disc-brown)" />
        <circle cx="58" cy="54" r="17" fill="#fff4ea" fillOpacity="0.55" />
        <circle cx="58" cy="54" r="17" fill="none" stroke="url(#disc-orange)" strokeWidth="7" />
        <path d="M49 47a11 11 0 0 1 9-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.9" />
      </motion.g>
    </svg>
  );
}

/** 02 Architect — a wireframe blueprint and a pencil sketching on it. */
export function ArchitectIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <Defs id="arch" />
      <g transform="rotate(-8 42 54)">
        <rect x="12" y="26" width="58" height="56" rx="6" fill="url(#arch-paper)" stroke="#e8cdb4" strokeWidth="1.5" />
        <g fill="none" stroke={BROWN} strokeWidth="2.2" strokeLinejoin="round">
          <rect x="19" y="33" width="44" height="42" rx="2" />
          <path d="M19 47h44M38 33v42M38 61h25" />
        </g>
        <rect x="41" y="50" width="19" height="8" rx="1.5" fill="#ffd2ad" />
      </g>
      {/* pencil: sketches back and forth */}
      <motion.g
        style={{ originX: "40px", originY: "72px" }}
        animate={{ rotate: [0, -6, 4, 0], x: [0, 4, -2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform="rotate(42 62 46)">
          <rect x="55" y="8" width="15" height="58" rx="3" fill="url(#arch-orange)" />
          <rect x="55" y="8" width="5" height="58" fill="#fff" opacity="0.25" />
          <rect x="55" y="4" width="15" height="9" rx="3" fill="url(#arch-brown)" />
          <path d="M55 66h15l-7.5 16z" fill="#f6d2ae" />
          <path d="M60 76.5h5l-2.5 5.5z" fill={BROWN_DARK} />
        </g>
      </motion.g>
    </svg>
  );
}

/** 03 Build — a laptop with code on screen. */
export function BuildIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <Defs id="build" />
      <rect x="18" y="20" width="64" height="44" rx="6" fill="url(#build-brown)" />
      <rect x="22" y="24" width="56" height="36" rx="3" fill="#3a1a0a" />
      <path d="M22 24h56v8H22z" fill="#fff" opacity="0.06" />
      <g fill="none" stroke="#ffe3c8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M38 36l-7 6 7 6" />
        <path d="M62 36l7 6-7 6" />
      </g>
      <motion.path
        d="M53 33l-6 18"
        stroke="#ff8a3a"
        strokeWidth="4"
        strokeLinecap="round"
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ duration: 1.1, repeat: Infinity }}
      />
      <path d="M10 66h80l-6 12H16z" fill="url(#build-orange)" />
      <path d="M10 66h80l-1.5 3H11.5z" fill="#ffd3a8" />
      {[0, 1, 2].map((r) =>
        Array.from({ length: 9 }, (_, c) => (
          <rect key={`${r}-${c}`} x={22 + c * 6.4 - r * 1} y={69.5 + r * 2.6} width="4.4" height="1.6" rx="0.6" fill="#a8400a" opacity="0.55" />
        )),
      )}
    </svg>
  );
}

/** 04 Launch & Scale — a rocket lifting off on a flickering flame. */
export function LaunchIcon() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible" aria-hidden>
      <Defs id="launch" />
      <defs>
        <linearGradient id="launch-body" x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#fbeee2" />
          <stop offset="1" stopColor="#e9cdb4" />
        </linearGradient>
        <linearGradient id="launch-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="0.5" stopColor="#ffa43a" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* smoke puffs */}
      {[
        [30, 88, 9],
        [42, 92, 11],
        [22, 94, 7],
      ].map(([cx, cy, r], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="#fffaf4"
          stroke="#f1dcc8"
          animate={{ scale: [0.9, 1.08, 0.9], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
      <motion.g
        animate={{ x: [0, 1.5, 0], y: [0, -3, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform="rotate(38 56 46)">
          {/* flame */}
          <motion.path
            d="M49 74q7 22 14 0z"
            fill="url(#launch-flame)"
            style={{ originX: "56px", originY: "74px" }}
            animate={{ scaleY: [1, 1.35, 0.9, 1.2, 1] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
          {/* fins */}
          <path d="M44 56l-10 12 2 8 10-8z" fill="url(#launch-brown)" />
          <path d="M68 56l10 12-2 8-10-8z" fill="url(#launch-brown)" />
          {/* body */}
          <path d="M56 10c12 10 15 30 12 62H44c-3-32 0-52 12-62z" fill="url(#launch-body)" stroke="#e5c7ab" strokeWidth="1.2" />
          <path d="M56 10c6 5 10 12 12 22H44c2-10 6-17 12-22z" fill="url(#launch-orange)" />
          <rect x="44" y="68" width="24" height="6" rx="2" fill="url(#launch-brown)" />
          <circle cx="56" cy="44" r="7.5" fill="url(#launch-brown)" />
          <circle cx="56" cy="44" r="4.5" fill="#ffb25e" />
          <circle cx="54.5" cy="42.5" r="1.6" fill="#fff" />
        </g>
      </motion.g>
    </svg>
  );
}

export const PROCESS_ICONS = [DiscoverIcon, ArchitectIcon, BuildIcon, LaunchIcon];
