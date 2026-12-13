import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { BrainCircuit } from "lucide-react";

import { cn } from "@/lib/utils";
import { brand, techStack } from "@/data/portfolio";
import { GlowingBadge } from "@/components/unlumen-ui/glowing-badge";
import { ScrambleText } from "@/components/unlumen-ui/scramble-text";
import { SectionHeading } from "@/components/ui/section-heading";
import { Parallax } from "@/components/ui/parallax";
import { TechIcon } from "@/components/ui/icons";
import { fadeUp, inView, stagger } from "@/components/ui/motion-presets";

/* ---------- data derived from the skills in resume.json ---------- */

const SCAN_MS = 3200; // how long the auto-scan rests on each domain
const DECODE_CHARS = "01<>/\\{}[]#*+=";

const TOTAL_SKILLS = techStack.reduce((n, g) => n + g.items.length, 0);

/* ---------- network geometry (SVG units, 400 × 400) ---------- */

const SIZE = 400;
const C = SIZE / 2;
const R_GROUP = 114;
const R_TECH = 178;
const polar = (r, a) => ({ x: C + r * Math.cos(a), y: C + r * Math.sin(a) });

/**
 * Domains sit on an inner ring, their technologies fan out on an outer ring inside the
 * domain's arc. Arcs are sized by skill count (with a floor) so small domains keep room.
 */
function buildNetwork(groups) {
  const weights = groups.map((g) => Math.max(g.items.length, 4));
  const total = weights.reduce((a, b) => a + b, 0);
  const toAngle = (slot) => (slot / total) * Math.PI * 2 - Math.PI / 2;
  let cursor = 0;

  return groups.map((g, i) => {
    const w = weights[i];
    const start = cursor;
    cursor += w;
    const n = g.items.length;
    const span = w * 0.8;
    const techs = g.items.map((name, t) => {
      const slot =
        start + w / 2 - span / 2 + (n === 1 ? span / 2 : (t / (n - 1)) * span);
      return { name, ...polar(R_TECH, toAngle(slot)) };
    });
    return {
      ...g,
      short: g.name.split(/\s|&/)[0],
      ...polar(R_GROUP, toAngle(start + w / 2)),
      techs,
    };
  });
}

/* ---------- left panel: neural map ---------- */

function NeuralMap({ nodes, active, onSelect, onRelease }) {
  const reduce = useReducedMotion();
  const current = nodes[active];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      {/* radar sweep */}
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[3%] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,90,0,0.22)_50deg,transparent_75deg)] [mask-image:radial-gradient(circle,black_25%,transparent_72%)]"
      />
      {/* slowly counter-rotating dashed halo */}
      <motion.div
        aria-hidden
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[1%] rounded-full border border-dashed border-white/[0.07]"
      />

      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <circle
          cx={C}
          cy={C}
          r={R_GROUP}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeDasharray="2 6"
        />
        <circle
          cx={C}
          cy={C}
          r={R_TECH}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeDasharray="1 7"
        />

        {/* synapses */}
        {nodes.map((n, i) => {
          const on = i === active;
          return (
            <g key={n.key}>
              <line
                x1={C}
                y1={C}
                x2={n.x}
                y2={n.y}
                stroke={on ? "#FF5A00" : "rgba(255,255,255,0.10)"}
                strokeWidth={on ? 1.6 : 1}
                strokeDasharray={on ? "4 5" : undefined}
                className={on ? "dash-flow" : undefined}
              />
              {n.techs.map((t) => (
                <line
                  key={t.name}
                  x1={n.x}
                  y1={n.y}
                  x2={t.x}
                  y2={t.y}
                  stroke={on ? "rgba(255,90,0,0.7)" : "rgba(255,255,255,0.06)"}
                  strokeWidth={on ? 1.2 : 1}
                  strokeDasharray={on ? "3 4" : undefined}
                  className={on ? "dash-flow" : undefined}
                />
              ))}
            </g>
          );
        })}

        {/* technology neurons */}
        {nodes.map((n, i) =>
          n.techs.map((t) => {
            const on = i === active;
            return (
              <g key={t.name}>
                {on && (
                  <circle
                    cx={t.x}
                    cy={t.y}
                    r={10}
                    fill="rgba(255,90,0,0.16)"
                    className="animate-pulse"
                  />
                )}
                <circle
                  cx={t.x}
                  cy={t.y}
                  r={on ? 4.5 : 3}
                  fill={on ? "#FF5A00" : "#34343c"}
                  stroke={on ? "#FFB185" : "rgba(255,255,255,0.08)"}
                  style={{ transition: "r .35s, fill .35s" }}
                />
              </g>
            );
          }),
        )}

        {/* data pulses: core → domain → each technology of the scanned domain */}
        {!reduce && (
          <g key={current.key}>
            {current.techs.map((t, k) => (
              <motion.circle
                key={t.name}
                r={2.6}
                fill="#FFD9C2"
                // a soft stroke reads as glow without the per-frame cost of an SVG filter
                stroke="rgba(255,90,0,0.4)"
                strokeWidth={4}
                initial={{ cx: C, cy: C, opacity: 0 }}
                animate={{
                  cx: [C, current.x, t.x],
                  cy: [C, current.y, t.y],
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.4,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatDelay: 0.5,
                  delay: k * 0.12,
                }}
              />
            ))}
          </g>
        )}
        {/* idle heartbeat to the other domains */}
        {!reduce &&
          nodes.map(
            (n, i) =>
              i !== active && (
                <motion.circle
                  key={`idle-${n.key}`}
                  r={1.8}
                  fill="#FF5A00"
                  initial={{ cx: C, cy: C, opacity: 0 }}
                  animate={{ cx: [C, n.x], cy: [C, n.y], opacity: [0, 0.7, 0] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: i * 0.37,
                    ease: "easeOut",
                  }}
                />
              ),
          )}
      </svg>

      {/* AI core */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        {[0, 1].map((k) => (
          <motion.span
            key={k}
            aria-hidden
            className="absolute inset-0 rounded-2xl border border-brand-orange/50"
            animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: k * 1.2,
              ease: "easeOut",
            }}
          />
        ))}
        <div className="relative flex h-14 w-14 flex-col items-center justify-center rounded-2xl border border-brand-orange/60 bg-brand-black shadow-orange-glow sm:h-16 sm:w-16">
          <span className="font-display text-xl font-bold text-brand-orange sm:text-2xl">
            {brand.mark}
          </span>
          <span className="mt-0.5 font-mono text-[7px] tracking-[0.25em] text-neutral-500 sm:text-[8px]">
            AI CORE
          </span>
        </div>
      </div>

      {/* domain nodes (real buttons: hover, focus or tap to lock the scan) */}
      {nodes.map((n, i) => {
        const on = i === active;
        return (
          <button
            key={n.key}
            type="button"
            aria-pressed={on}
            aria-label={`${n.name}: ${n.items.join(", ")}`}
            onMouseEnter={() => onSelect(i)}
            onMouseLeave={onRelease}
            onFocus={() => onSelect(i)}
            onBlur={onRelease}
            onClick={() => onSelect(i)}
            style={{
              left: `${(n.x / SIZE) * 100}%`,
              top: `${(n.y / SIZE) * 100}%`,
            }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-xl focus-visible:outline-none"
          >
            <motion.span
              animate={{ scale: on ? 1.15 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl border bg-brand-black transition-[border-color,box-shadow] duration-300 sm:h-11 sm:w-11",
                on
                  ? "border-brand-orange shadow-[0_0_24px_rgba(255,90,0,0.55)]"
                  : "border-brand-border group-hover:border-neutral-600 group-focus-visible:border-brand-orange",
              )}
              style={{ color: n.color }}
            >
              <TechIcon name={n.icon} className="h-5 w-5" />
            </motion.span>
            <span
              className={cn(
                "absolute top-full left-1/2 mt-1.5 -translate-x-1/2 font-mono text-[9px] tracking-wider whitespace-nowrap uppercase transition-colors",
                on ? "text-brand-orange" : "text-neutral-500",
              )}
            >
              {n.short}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ScanReadout({ group, locked }) {
  return (
    <div className="relative border-t border-brand-border bg-brand-black/60 px-5 py-4">
      <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
        <span className="flex shrink-0 items-center gap-2 text-neutral-500">
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              locked ? "bg-emerald-400" : "animate-pulse bg-brand-orange",
            )}
          />
          {locked ? "locked" : "scanning"}
        </span>
        <span
          className="truncate font-semibold text-brand-orange"
          aria-live="polite"
        >
          <ScrambleText
            key={group.key}
            text={group.name.toUpperCase()}
            scrambleSpeed={26}
            characters={DECODE_CHARS}
          />
        </span>
        <span className="shrink-0 text-neutral-500">
          {String(group.items.length).padStart(2, "0")} nodes
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={group.key}
          initial="hidden"
          animate="show"
          exit="exit"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.04 } },
            exit: { opacity: 0, transition: { duration: 0.15 } },
          }}
          className="mt-3 flex min-h-[3.25rem] flex-wrap content-start gap-1.5"
        >
          {group.items.map((s) => (
            <motion.li
              key={s}
              variants={{
                hidden: { opacity: 0, y: 6, filter: "blur(4px)" },
                show: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              className="rounded-md border border-brand-orange/30 bg-brand-orange/10 px-2 py-0.5 font-mono text-[10.5px] text-neutral-200"
            >
              {s}
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>

      {/* time left on this domain before the scan moves on */}
      <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-brand-border">
        <motion.div
          key={`${group.key}-${locked}`}
          className="h-full origin-left bg-gradient-to-r from-brand-orange-hover to-brand-orange"
          initial={{ scaleX: locked ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: locked ? 0 : SCAN_MS / 1000, ease: "linear" }}
        />
      </div>
    </div>
  );
}

function NeuralPanel({ nodes, active, locked, onSelect, onRelease }) {
  return (
    <motion.div
      variants={fadeUp}
      className="relative overflow-hidden rounded-3xl border border-brand-border bg-brand-surface lg:sticky lg:top-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-radial"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,rgba(255,90,0,0.14),transparent_55%)]"
      />

      <div className="relative flex items-center justify-between border-b border-brand-border px-5 py-3 font-mono text-[10px] tracking-wider uppercase">
        <span className="flex items-center gap-2 text-neutral-300">
          <BrainCircuit className="h-4 w-4 text-brand-orange" />
          Neural Stack Map
        </span>
        <span className="text-neutral-500">
          {TOTAL_SKILLS} skills · {techStack.length} domains
        </span>
      </div>

      <div className="relative px-6 pt-6 pb-8 sm:px-8">
        <NeuralMap
          nodes={nodes}
          active={active}
          onSelect={onSelect}
          onRelease={onRelease}
        />
      </div>

      <ScanReadout group={nodes[active]} locked={locked} />
    </motion.div>
  );
}

/* ---------- right side: AI skill cards ---------- */

/** Text that decodes from glyphs into the word; reserves its width so nothing jumps. */
function DecodeText({ text, run, replay, delay }) {
  const reduce = useReducedMotion();
  if (reduce) return text;
  return (
    <span className="relative inline-block">
      <span className="invisible">{text}</span>
      <span className="absolute inset-0 whitespace-nowrap">
        {run && (
          <ScrambleText
            key={replay}
            text={text}
            delay={delay}
            scrambleSpeed={22}
            characters={DECODE_CHARS}
            scrambledClassName="text-brand-orange/70"
          />
        )}
      </span>
    </span>
  );
}

function SignalBars({ active }) {
  return (
    <div aria-hidden className="flex h-5 items-end gap-0.5">
      {[0.45, 0.75, 1, 0.6, 0.85].map((h, i) => (
        <motion.span
          key={i}
          className={cn(
            "h-full w-1 rounded-sm transition-colors duration-300",
            active ? "bg-brand-orange" : "bg-neutral-700",
          )}
          style={{ originY: 1 }}
          animate={
            active
              ? { scaleY: [h * 0.35, h, h * 0.55, h] }
              : { scaleY: h * 0.5 }
          }
          transition={
            active
              ? {
                  duration: 0.9,
                  repeat: Infinity,
                  repeatType: "mirror",
                  delay: i * 0.1,
                }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

// where each card floats in from, by position: top-left, top-right, left, right, bottom-left, bottom-right
const FLOAT_FROM = [
  { x: -240, y: -140, rotate: -12 },
  { x: 240, y: -140, rotate: 12 },
  { x: -300, y: 0, rotate: -7 },
  { x: 300, y: 0, rotate: 7 },
  { x: -240, y: 170, rotate: 10 },
  { x: 240, y: 170, rotate: -10 },
];

const floatIn = {
  hidden: ({ from }) => ({
    opacity: 0,
    ...from,
    scale: 0.82,
    filter: "blur(10px)",
    // drifting back out (after the card leaves view) is quick, so it is ready to float in again
    transition: { duration: 0.45, ease: [0.4, 0, 1, 1] },
  }),
  show: ({ delay }) => ({
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      default: { type: "spring", stiffness: 60, damping: 14, mass: 1, delay },
      opacity: { duration: 0.6, delay },
      filter: { duration: 0.8, delay },
    },
  }),
};

function SkillCard({ skill, index, active, onEnter, onLeave }) {
  const ref = useRef(null);
  // in-view check watches this unmoved wrapper: the card itself starts far off to one side.
  // Not `once`: the card floats out when scrolled away and floats back in every time it returns.
  const entered = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className="h-full">
      <motion.div
        // floats in from its own direction when it scrolls into view; the second card of a row trails slightly
        custom={{
          from: FLOAT_FROM[index % FLOAT_FROM.length],
          delay: (index % 2) * 0.15,
        }}
        variants={floatIn}
        initial="hidden"
        animate={entered ? "show" : "hidden"}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        className="relative h-full rounded-2xl p-px"
      >
        {/* border: rotating light beam while this domain is being scanned */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 overflow-hidden rounded-2xl transition-colors duration-500",
            active
              ? "bg-brand-orange/25"
              : skill.primary
                ? "bg-brand-orange/45"
                : "bg-brand-border",
          )}
        >
          {active && (
            <motion.div
              className="absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 bg-[conic-gradient(from_0deg,transparent_0deg,#FF5A00_60deg,transparent_120deg)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>

        <div
          className={cn(
            "relative h-full overflow-hidden rounded-[15px] bg-brand-surface p-6 transition-shadow duration-500",
            active && "shadow-[inset_0_0_48px_rgba(255,90,0,0.10)]",
          )}
        >
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 bg-grid mask-radial transition-opacity duration-500",
              active ? "opacity-60" : "opacity-0",
            )}
          />
          {/* scan beam */}
          {active && !reduce && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-brand-orange/12 to-transparent"
              initial={{ y: "-100%" }}
              animate={{ y: "450%" }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
            />
          )}

          <div className="relative flex items-start justify-between">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.08 }}
              className={cn(
                "relative flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-300",
                active || skill.primary
                  ? "border-brand-orange/50 bg-brand-orange/15"
                  : "border-brand-border bg-brand-black",
              )}
              style={{ color: skill.color }}
            >
              {/* breathing glow: a fixed shadow faded by opacity (cheap) rather than an animated shadow */}
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-xl shadow-[0_0_28px_rgba(255,90,0,0.55)]"
                initial={false}
                animate={active ? { opacity: [0, 1, 0] } : { opacity: 0 }}
                transition={
                  active
                    ? { duration: 1.8, repeat: Infinity }
                    : { duration: 0.3 }
                }
              />
              <TechIcon name={skill.icon} />
            </motion.div>
            <SignalBars active={active} />
          </div>

          <div className="relative mt-5 flex flex-wrap items-center gap-2">
            <h3 className="font-display text-lg font-bold text-white">
              {skill.name}
            </h3>
            {skill.primary && (
              <GlowingBadge
                variant="brand"
                className="px-2.5 py-0.5 text-[9px] font-bold tracking-wider uppercase"
              >
                Primary
              </GlowingBadge>
            )}
          </div>
          <p className="relative mt-1 font-mono text-[10px] tracking-[0.18em] text-neutral-500 uppercase">
            {String(skill.items.length).padStart(2, "0")} skills · domain{" "}
            {String(index + 1).padStart(2, "0")}
          </p>

          <ul className="relative mt-4 flex flex-wrap gap-2">
            {skill.items.map((item, k) => (
              <li
                key={item}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-300",
                  active
                    ? "border-brand-orange/40 bg-brand-orange/10 text-neutral-100"
                    : "border-brand-border bg-brand-black text-neutral-300",
                )}
              >
                <DecodeText
                  text={item}
                  run={entered}
                  replay={active ? 1 : 0}
                  delay={k * 60}
                />
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

/* ---------- section ---------- */

export function TechStack() {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, { margin: "-25% 0px -25% 0px" });
  const nodes = useMemo(() => buildNetwork(techStack), []);
  const [active, setActive] = useState(() =>
    Math.max(
      0,
      techStack.findIndex((s) => s.primary),
    ),
  );
  const [locked, setLocked] = useState(false);

  // auto-scan through the domains while the section is on screen and nothing is hovered
  useEffect(() => {
    if (!visible || locked) return;
    const id = setInterval(
      () => setActive((a) => (a + 1) % nodes.length),
      SCAN_MS,
    );
    return () => clearInterval(id);
  }, [visible, locked, nodes.length]);

  const select = (i) => {
    setActive(i);
    setLocked(true);
  };
  const release = () => setLocked(false);

  return (
    // overflow-x-clip (not hidden) so the sticky panel keeps sticking
    <section
      ref={sectionRef}
      id="tech-stack"
      className="relative isolate overflow-x-clip border-t border-brand-border/70 bg-[#0E0E11] py-24 lg:py-32"
    >
      <Parallax
        distance={180}
        aria-hidden
        className="pointer-events-none absolute top-1/4 -right-40 -z-10"
      >
        <div className="h-[30rem] w-[30rem] rounded-full bg-brand-orange/10 blur-3xl" />
      </Parallax>
      <Parallax
        distance={-120}
        aria-hidden
        className="pointer-events-none absolute bottom-10 -left-32 -z-10"
      >
        <div className="h-80 w-80 rounded-full bg-brand-orange/[0.07] blur-3xl" />
      </Parallax>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="split"
          eyebrow="Core Technologies"
          title="Tech"
          accent="Stack"
        />

        <motion.div
          {...inView(0.1)}
          variants={stagger(0.1)}
          className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12"
        >
          {/* self-stretch gives the sticky panel the full column height to travel in */}
          <div className="lg:col-span-5 lg:self-stretch">
            <NeuralPanel
              nodes={nodes}
              active={active}
              locked={locked}
              onSelect={select}
              onRelease={release}
            />
          </div>
          <motion.div
            variants={stagger(0.08)}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7"
          >
            {techStack.map((s, i) => (
              // right column drifts more than the left for a staggered, layered feel (desktop only)
              <Parallax
                key={s.key}
                distance={i % 2 ? 60 : 15}
                desktopOnly
                className="h-full"
              >
                <SkillCard
                  skill={s}
                  index={i}
                  active={i === active}
                  onEnter={() => select(i)}
                  onLeave={release}
                />
              </Parallax>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
