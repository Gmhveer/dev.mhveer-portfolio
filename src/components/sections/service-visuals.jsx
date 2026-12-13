import { motion } from "motion/react";
import { Check, MousePointer2 } from "lucide-react";

/*
 * Animated "image" panels for the service cards. Each scene is drawn on a fixed
 * 320×180 stage (so SVG coordinates line up) that is scaled down on narrow cards.
 *
 * Motion is driven two ways:
 * - variants `show` / `hover` come from the card (it is in view / under the cursor);
 * - small ambient loops run on their own so the panel never looks frozen.
 */

const spring = { type: "spring", stiffness: 160, damping: 16 };

function Stage({ children }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        variants={{ hover: { scale: 1.04 } }}
        transition={spring}
        className="relative h-[180px] w-[320px] shrink-0 origin-center scale-[0.82] min-[400px]:scale-90 sm:scale-100"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ---------- 1. custom web apps: a live dashboard in a browser window ---------- */

const BARS = [0.45, 0.7, 0.5, 0.85, 0.62, 1, 0.78];

function WebAppScene() {
  return (
    <Stage>
      <motion.div
        variants={{ hidden: { y: 40, opacity: 0 }, show: { y: 0, opacity: 1, transition: { ...spring, delay: 0.2 } } }}
        className="absolute inset-x-4 top-3 bottom-0 overflow-hidden rounded-t-2xl border border-[#f1dcc8] bg-white shadow-[0_18px_40px_-18px_rgba(160,80,20,0.45)]"
      >
        <div className="flex items-center gap-1.5 border-b border-[#f4e6d8] px-3 py-2">
          {["#ff8a65", "#ffc067", "#8bd18b"].map((c) => (
            <span key={c} className="h-2 w-2 rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-2 h-3.5 flex-1 rounded-full bg-[#fbf1e7] px-2 text-[7px] leading-[14px] text-[#b08566]">
            app.yourproduct.com
          </span>
        </div>
        <div className="flex h-full gap-2.5 p-2.5">
          <div className="w-10 space-y-1.5 rounded-lg bg-[#fff6ee] p-1.5">
            <span className="block h-1.5 rounded-full bg-brand-orange" />
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="block h-1.5 rounded-full bg-[#f0d9c4]" />
            ))}
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-2 gap-2">
              {[
                ["Active users", "12.4k"],
                ["Revenue", "+38%"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-[#f4e6d8] p-1.5">
                  <p className="text-[6px] text-[#b08566]">{k}</p>
                  <p className="font-display text-[11px] font-bold text-[#3b1d0e]">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-2 flex h-[62px] items-end gap-1.5 rounded-lg bg-[#fffaf5] px-2 pb-1.5">
              {BARS.map((h, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={{
                    hidden: { scaleY: 0 },
                    show: (k) => ({ scaleY: 1, transition: { ...spring, delay: 0.45 + k * 0.06 } }),
                    hover: (k) => ({ scaleY: [1, 0.35, 1], transition: { duration: 0.7, delay: k * 0.05 } }),
                  }}
                  style={{ height: `${h * 100}%`, originY: 1 }}
                  className="flex-1 rounded-t-[3px] bg-gradient-to-t from-brand-orange to-[#ffb06b]"
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* live badge */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1 -right-1 flex items-center gap-1.5 rounded-full border border-[#e9f4e6] bg-white px-2.5 py-1 text-[9px] font-semibold text-[#3b1d0e] shadow-md"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-60" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-green-500" />
        </span>
        Live
      </motion.div>

      {/* cursor exploring the dashboard */}
      <motion.div
        animate={{ x: [210, 150, 235, 210], y: [120, 70, 60, 120] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 text-[#3b1d0e]"
      >
        <MousePointer2 className="h-4 w-4 fill-white" />
      </motion.div>
    </Stage>
  );
}

/* ---------- 2. database & API design: endpoints flowing into a database ---------- */

const ENDPOINTS = [
  { method: "GET", path: "/users", color: "#16a34a", y: 34 },
  { method: "POST", path: "/orders", color: "#ff5a00", y: 84 },
  { method: "PUT", path: "/plans", color: "#2563eb", y: 134 },
];

function ApiScene() {
  return (
    <Stage>
      {/* connection lines with data flowing along them */}
      <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" aria-hidden>
        {ENDPOINTS.map((e, i) => (
          <motion.path
            key={e.path}
            d={`M118 ${e.y + 10} C 165 ${e.y + 10}, 175 92, 214 92`}
            fill="none"
            stroke="#ffb27a"
            strokeWidth="1.6"
            strokeDasharray="4 5"
            className="dash-flow"
            // fade, not pathLength: pathLength would replace the dash pattern the flow relies on
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, delay: 0.5 + i * 0.12 } } }}
          />
        ))}
      </svg>

      {ENDPOINTS.map((e, i) => (
        <motion.div
          key={e.path}
          custom={i}
          variants={{
            hidden: { x: -30, opacity: 0 },
            show: (k) => ({ x: 0, opacity: 1, transition: { ...spring, delay: 0.25 + k * 0.1 } }),
            hover: (k) => ({ x: 6, transition: { ...spring, delay: k * 0.05 } }),
          }}
          style={{ top: e.y }}
          className="absolute left-2 flex w-[112px] items-center gap-1.5 rounded-lg border border-[#f1dcc8] bg-white px-2 py-1.5 font-mono text-[9px] text-[#3b1d0e] shadow-sm"
        >
          <span className="rounded px-1 py-0.5 text-[7px] font-bold text-white" style={{ background: e.color }}>
            {e.method}
          </span>
          {e.path}
        </motion.div>
      ))}

      {/* database cylinder */}
      <motion.svg
        viewBox="0 0 80 96"
        className="absolute top-[42px] left-[212px] h-[96px] w-[80px] drop-shadow-[0_14px_18px_rgba(160,70,10,0.35)]"
        variants={{ hidden: { scale: 0.6, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { ...spring, delay: 0.35 } }, hover: { y: -4 } }}
        aria-hidden
      >
        <defs>
          <linearGradient id="db-side" x1="0" x2="1">
            <stop offset="0" stopColor="#ff7a2e" />
            <stop offset="0.55" stopColor="#ffa25e" />
            <stop offset="1" stopColor="#e85a10" />
          </linearGradient>
        </defs>
        {[62, 36, 10].map((y, i) => (
          <g key={y}>
            <path d={`M4 ${y + 10} v18 a36 10 0 0 0 72 0 v-18`} fill="url(#db-side)" />
            <ellipse cx="40" cy={y + 10} rx="36" ry="10" fill={i === 2 ? "#ffd2ad" : "#ffb787"} />
          </g>
        ))}
        {[24, 50, 76].map((y) => (
          <circle key={y} cx="62" cy={y + 6} r="2" fill="#fff4ea" />
        ))}
      </motion.svg>

      {/* response toast */}
      <motion.div
        animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -6] }}
        transition={{ duration: 3.2, repeat: Infinity, times: [0, 0.15, 0.75, 1], repeatDelay: 0.6 }}
        className="absolute top-2 right-0 rounded-full bg-[#3b1d0e] px-2.5 py-1 font-mono text-[9px] font-semibold text-[#ffd2ad] shadow-md"
      >
        200 OK · 38ms
      </motion.div>
    </Stage>
  );
}

/* ---------- 3. scale & cloud: a pipeline shipping to the cloud ---------- */

const STAGES = ["Build", "Test", "Deploy"];
const PIPE_MS = 3.6;

function CloudScene() {
  return (
    <Stage>
      <motion.svg
        viewBox="0 0 160 92"
        className="absolute top-0 left-1/2 h-[92px] w-[160px] -translate-x-1/2 drop-shadow-[0_16px_20px_rgba(200,90,20,0.35)]"
        variants={{ hidden: { y: -20, opacity: 0 }, show: { y: 0, opacity: 1, transition: { ...spring, delay: 0.2 } } }}
        aria-hidden
      >
        <defs>
          <linearGradient id="cloud-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#ffe0c4" />
          </linearGradient>
        </defs>
        <path
          d="M40 84h82a28 28 0 0 0 2-56 38 38 0 0 0-72-6 30 30 0 0 0-12 62z"
          fill="url(#cloud-fill)"
          stroke="#ffc79c"
          strokeWidth="2"
        />
        <motion.path
          d="M66 56l12 12 22-26"
          fill="none"
          stroke="#ff5a00"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ pathLength: [0, 0, 1, 1] }}
          transition={{ duration: PIPE_MS, repeat: Infinity, times: [0, 0.78, 0.92, 1] }}
        />
      </motion.svg>

      {/* pipeline */}
      <div className="absolute inset-x-3 top-[112px]">
        <div className="absolute top-1/2 right-10 left-10 h-1 -translate-y-1/2 rounded-full bg-[#f6dcc6]">
          <motion.div
            animate={{ scaleX: [0, 1, 1] }}
            transition={{ duration: PIPE_MS, repeat: Infinity, times: [0, 0.75, 1], ease: "linear" }}
            className="h-full origin-left rounded-full bg-gradient-to-r from-brand-orange to-[#ffb06b]"
          />
        </div>
        <div className="relative flex justify-between">
          {STAGES.map((s, i) => (
            <motion.div
              key={s}
              custom={i}
              variants={{
                hidden: { y: 20, opacity: 0 },
                show: (k) => ({ y: 0, opacity: 1, transition: { ...spring, delay: 0.35 + k * 0.1 } }),
                hover: (k) => ({ y: [0, -6, 0], transition: { duration: 0.5, delay: k * 0.08 } }),
              }}
              className="flex items-center gap-1.5 rounded-full border border-[#f1dcc8] bg-white py-1 pr-3 pl-1 text-[10px] font-semibold text-[#3b1d0e] shadow-sm"
            >
              <motion.span
                animate={{ backgroundColor: ["#f6dcc6", "#f6dcc6", "#ff5a00", "#ff5a00"] }}
                transition={{ duration: PIPE_MS, repeat: Infinity, times: [0, 0.05 + i * 0.32, 0.1 + i * 0.32, 1] }}
                className="flex h-5 w-5 items-center justify-center rounded-full text-white"
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </motion.span>
              {s}
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#3b1d0e] px-3 py-1 text-[9px] font-semibold text-[#ffd2ad] shadow-md"
      >
        99.99% uptime · auto-scaling
      </motion.div>
    </Stage>
  );
}

/* ---------- 4. UI/UX engineering: an artboard with a pen tool and swatches ---------- */

const SWATCHES = ["#ff5a00", "#ffb06b", "#3b1d0e", "#fbe3cf"];

function DesignScene() {
  return (
    <Stage>
      <motion.div
        variants={{ hidden: { scale: 0.85, opacity: 0, rotate: -4 }, show: { scale: 1, opacity: 1, rotate: -2, transition: { ...spring, delay: 0.2 } }, hover: { rotate: 0 } }}
        className="absolute top-3 left-6 h-[150px] w-[200px] rounded-2xl border border-[#f1dcc8] bg-white p-3 shadow-[0_18px_40px_-18px_rgba(160,80,20,0.45)]"
      >
        <div className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-full bg-gradient-to-br from-brand-orange to-[#ffb06b]" />
          <div className="space-y-1">
            <span className="block h-1.5 w-16 rounded-full bg-[#3b1d0e]" />
            <span className="block h-1.5 w-10 rounded-full bg-[#f0d9c4]" />
          </div>
        </div>
        <div className="mt-2.5 h-12 rounded-lg bg-gradient-to-br from-[#fff1e4] to-[#ffdcbf]" />
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-5 rounded-md border border-[#f4e6d8] bg-[#fffaf5]" />
          ))}
        </div>
        <motion.span
          variants={{ hover: { scale: 1.08 } }}
          className="mt-2 block h-5 w-20 rounded-full bg-brand-orange shadow-[0_6px_14px_-4px_rgba(255,90,0,0.6)]"
        />
      </motion.div>

      {/* pen tool drawing a curve across the board */}
      <svg viewBox="0 0 320 180" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <motion.path
          d="M40 150 C 90 90, 150 175, 205 110 S 280 60, 300 30"
          fill="none"
          stroke="#ff5a00"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 5, repeat: Infinity, times: [0, 0.5, 0.85, 1], ease: "easeInOut" }}
        />
        {[
          [40, 150],
          [205, 110],
          [300, 30],
        ].map(([x, y]) => (
          <rect key={x} x={x - 4} y={y - 4} width="8" height="8" rx="1.5" fill="#fff" stroke="#ff5a00" strokeWidth="1.6" />
        ))}
        <line x1="175" y1="140" x2="235" y2="80" stroke="#ffb06b" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="175" cy="140" r="3" fill="#ffb06b" />
        <circle cx="235" cy="80" r="3" fill="#ffb06b" />
      </svg>

      {/* swatches with a moving selection ring */}
      <motion.div
        variants={{ hidden: { x: 30, opacity: 0 }, show: { x: 0, opacity: 1, transition: { ...spring, delay: 0.4 } } }}
        className="absolute top-10 right-3 flex flex-col gap-2 rounded-2xl border border-[#f1dcc8] bg-white p-2 shadow-md"
      >
        {SWATCHES.map((c, i) => (
          <span key={c} className="relative h-5 w-5 rounded-full border border-black/5" style={{ background: c }}>
            {i === 0 && (
              <motion.span
                animate={{ y: [0, 28, 56, 84, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-1 rounded-full border-2 border-[#3b1d0e]"
              />
            )}
          </span>
        ))}
      </motion.div>

      {/* collaborator cursor */}
      <motion.div
        animate={{ x: [150, 110, 170, 150], y: [40, 95, 120, 40] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 flex items-start"
      >
        <MousePointer2 className="h-4 w-4 fill-brand-orange text-brand-orange" />
        <span className="mt-3 rounded-md bg-brand-orange px-1.5 py-0.5 text-[8px] font-semibold text-white">You</span>
      </motion.div>
    </Stage>
  );
}

const SCENES = { code: WebAppScene, database: ApiScene, cloud: CloudScene, pen: DesignScene };

/** Warm illustrated panel at the top of a service card. */
export function ServiceVisual({ kind }) {
  const Scene = SCENES[kind];
  return (
    <motion.div
      variants={{
        hidden: { clipPath: "inset(18% 8% 18% 8% round 28px)", opacity: 0 },
        show: { clipPath: "inset(0% 0% 0% 0% round 22px)", opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 } },
      }}
      className="relative h-52 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#fff6ee] via-[#ffeedf] to-[#ffdfc4]"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(#f3b98d_1px,transparent_1.2px)] [background-size:16px_16px] opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div aria-hidden className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-brand-orange/20 blur-3xl" />
      {Scene && <Scene />}
    </motion.div>
  );
}
