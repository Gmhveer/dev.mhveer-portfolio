import { motion } from "motion/react";
import { ArrowUpRight, Rocket } from "lucide-react";

import { cn } from "@/lib/utils";
import { process, services } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Parallax } from "@/components/ui/parallax";
import { Tilt } from "@/components/unlumen-ui/tilt";
import { fadeUp, inView, stagger } from "@/components/ui/motion-presets";
import { FloatIn } from "@/components/ui/float-in";
import { ServiceVisual } from "./service-visuals";
import { PROCESS_ICONS } from "./process-icons";

/* ---------------- service cards ---------------- */

// the card itself is moved by <FloatIn>; this only sequences its insides (panel, text) once it arrives
const cardIn = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
};

// 2×2 grid: each card floats in from its own corner
const CARD_FROM = ["topLeft", "topRight", "bottomLeft", "bottomRight"];

function ServiceCard({ service, index }) {
  return (
    <motion.article variants={cardIn} whileHover="hover" className="h-full">
      <Tilt rotationFactor={5} springOptions={{ stiffness: 200, damping: 20 }} className="h-full">
        <SpotlightCard
          color="rgba(255, 90, 0, 0.07)"
          borderColor="rgba(255, 90, 0, 0.7)"
          className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-neutral-200/80 bg-white p-3 shadow-[0_20px_50px_-30px_rgba(120,60,20,0.35)] transition-shadow duration-500 hover:shadow-[0_30px_70px_-30px_rgba(255,90,0,0.35)]"
        >
          <ServiceVisual kind={service.icon} />

          <motion.div variants={fadeUp} className="flex flex-1 flex-col px-4 pt-6 pb-4 sm:px-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-brand-black">
                {service.title}
                <motion.span
                  variants={{ hover: { opacity: 1, x: 0, y: 0 } }}
                  initial={{ opacity: 0, x: -6, y: 6 }}
                  className="text-brand-orange"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </motion.span>
              </h3>
              <span className="font-display text-sm font-bold text-neutral-300 transition-colors duration-300 group-hover/spot:text-brand-orange">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <p className="mt-3 leading-relaxed text-neutral-600">{service.body}</p>

            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              {service.points.map((p, k) => (
                <motion.li
                  key={p}
                  custom={k}
                  variants={{ hover: (i) => ({ y: -3, transition: { type: "spring", stiffness: 400, damping: 15, delay: i * 0.04 } }) }}
                  className="rounded-full border border-[#f6dcc6] bg-[#fff7f0] px-3 py-1 text-xs font-medium text-[#8a4a22]"
                >
                  {p}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* bottom accent line sweeps in on hover */}
          <motion.span
            aria-hidden
            variants={{ hover: { scaleX: 1 } }}
            initial={{ scaleX: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-brand-orange to-brand-orange-soft"
          />
        </SpotlightCard>
      </Tilt>
    </motion.article>
  );
}

/* ---------------- process: "How We'll Work Together" ---------------- */

const STEP_GAP = 0.55; // seconds between steps as the line reaches each badge
const TILT = [-6, 5, -4, 6]; // resting angle of each icon tile

// arcs through the four badge centres (12.5 / 37.5 / 62.5 / 87.5 %): high, low, high.
// Every arc bows upwards so the line never runs behind the cards below the badges.
const WAVE = "M125 60 C 210 4, 290 4, 375 60 C 455 32, 545 32, 625 60 C 710 4, 790 4, 875 60";

function Sparks({ side }) {
  return (
    <div
      aria-hidden
      className={cn("absolute top-1 h-10 w-10", side === "left" ? "-left-5 -rotate-12" : "-right-5 rotate-[100deg]")}
    >
      {[-40, 0, 40].map((deg, i) => (
        <motion.span
          key={deg}
          className="absolute bottom-0 left-1/2 h-4 w-1 origin-bottom rounded-full bg-gradient-to-t from-brand-orange to-[#ffb25e]"
          style={{ rotate: deg, translateX: "-50%" }}
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.18 }}
        />
      ))}
    </div>
  );
}

function ProcessStep({ step, index }) {
  const Icon = PROCESS_ICONS[index];
  const at = index * STEP_GAP;

  return (
    <li className="relative flex flex-col items-center lg:px-3">
      {/* glossy icon tile drops in, then floats */}
      <div className="relative flex h-40 items-end justify-center pb-3">
        <motion.div
          variants={{
            hidden: { opacity: 0, y: -50, scale: 0.7, rotate: TILT[index] - 14 },
            show: { opacity: 1, y: 0, scale: 1, rotate: TILT[index], transition: { type: "spring", stiffness: 120, damping: 12, delay: at } },
          }}
          whileHover={{ scale: 1.08, rotate: 0 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.4 + index * 0.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
            className="relative h-28 w-28 rounded-[1.75rem] bg-[linear-gradient(145deg,#fffdf9_0%,#fbe9d8_60%,#f4d3b6_100%)] p-4 shadow-[0_26px_40px_-18px_rgba(170,80,15,0.55),inset_0_2px_0_rgba(255,255,255,0.95),inset_0_-8px_14px_rgba(214,130,60,0.22)] ring-1 ring-white/80 sm:h-32 sm:w-32 sm:p-3.5"
          >
            <Icon />
          </motion.div>
          {index === 0 && <Sparks side="left" />}
          {index === PROCESS_ICONS.length - 1 && <Sparks side="right" />}
        </motion.div>
      </div>

      {/* numbered badge pops as the line reaches it */}
      <motion.div
        variants={{
          hidden: { scale: 0, opacity: 0 },
          show: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 14, delay: 0.15 + at } },
        }}
        className="relative z-10 -mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#7a3a16,#2e1508_70%)] font-display text-lg font-bold text-white shadow-[0_0_0_4px_#ffd9b5,0_0_26px_6px_rgba(255,120,30,0.55)]"
      >
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border-2 border-brand-orange"
          animate={{ scale: [1, 1.55], opacity: [0.7, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
        />
        {step.step}
      </motion.div>

      {/* card */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 40 },
          show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 90, damping: 16, delay: 0.3 + at } },
        }}
        whileHover="lift"
        className="flex w-full flex-1 flex-col"
      >
        <motion.div
          variants={{ lift: { y: -8 } }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative flex flex-1 flex-col items-center rounded-[1.75rem] border border-white bg-[linear-gradient(180deg,rgba(255,252,248,0.95),rgba(255,244,234,0.9))] px-6 pt-12 pb-7 text-center shadow-[0_24px_50px_-28px_rgba(170,80,15,0.5)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-24px_rgba(255,110,20,0.45)]"
        >
          <h4 className="font-display text-2xl font-bold tracking-tight text-[#3b1d0e]">{step.title}</h4>
          <p className="mt-3 mb-6 max-w-[16rem] text-[15px] leading-relaxed text-[#6b4a35]">{step.body}</p>
          <motion.span
            aria-hidden
            variants={{ lift: { width: 72 } }}
            className="mt-auto h-1.5 w-12 rounded-full bg-gradient-to-r from-brand-orange to-[#ffb25e] shadow-[0_4px_12px_rgba(255,90,0,0.45)]"
          />
        </motion.div>
      </motion.div>
    </li>
  );
}

function CornerWave({ className, flip }) {
  return (
    <svg viewBox="0 0 320 300" aria-hidden className={cn("pointer-events-none absolute", flip && "rotate-180", className)}>
      <defs>
        <linearGradient id={`wave-${flip ? "b" : "a"}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4561a" />
          <stop offset="1" stopColor="#f6a050" />
        </linearGradient>
      </defs>
      <path d="M0 0H300C250 50 200 60 150 110S90 200 0 290Z" fill={`url(#wave-${flip ? "b" : "a"})`} opacity="0.28" />
      <path d="M0 0H220C180 40 140 50 105 90S60 160 0 210Z" fill={`url(#wave-${flip ? "b" : "a"})`} />
    </svg>
  );
}

function ProcessSection() {
  return (
    <div className="relative mt-28 overflow-hidden rounded-[2.5rem] bg-[linear-gradient(160deg,#fff8f1_0%,#ffefe1_55%,#ffe5ce_100%)] px-5 pt-16 pb-14 shadow-[0_40px_90px_-50px_rgba(200,90,20,0.6)] ring-1 ring-[#f6dcc3] sm:px-10 lg:px-12 lg:pt-20 lg:pb-16">
      {/* decoration: warm corner waves + dot fields */}
      <Parallax distance={40} className="pointer-events-none absolute -top-6 -left-6">
        <motion.div animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} style={{ originX: 0, originY: 0 }}>
          <CornerWave className="relative h-48 w-52 sm:h-60 sm:w-64" />
        </motion.div>
      </Parallax>
      <Parallax distance={-40} className="pointer-events-none absolute -right-6 -bottom-6">
        <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} style={{ originX: 1, originY: 1 }}>
          <CornerWave flip className="relative h-48 w-52 sm:h-60 sm:w-64" />
        </motion.div>
      </Parallax>
      <div aria-hidden className="pointer-events-none absolute top-10 right-10 hidden h-24 w-44 bg-[radial-gradient(#f2a46a_1.6px,transparent_1.8px)] [background-size:18px_18px] opacity-70 sm:block" />
      <div aria-hidden className="pointer-events-none absolute bottom-5 left-5 hidden h-14 w-28 bg-[radial-gradient(#f2a46a_1.6px,transparent_1.8px)] [background-size:18px_18px] opacity-60 sm:block" />

      {/* heading */}
      <motion.div {...inView(0.5)} variants={stagger(0.12)} className="relative text-center">
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-4">
          <span className="hidden h-px w-28 bg-gradient-to-r from-transparent to-[#e9b894] sm:block" />
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#fff6ec] to-[#ffe4cb] px-5 py-2 font-display text-base font-semibold text-[#8a3c10] shadow-[0_10px_24px_-12px_rgba(200,90,20,0.6)] ring-1 ring-[#f8d4b0]">
            <motion.span animate={{ y: [0, -3, 0], rotate: [0, -8, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
              <Rocket className="h-5 w-5 text-brand-orange" />
            </motion.span>
            Our Process
          </span>
          <span className="hidden h-px w-28 bg-gradient-to-l from-transparent to-[#e9b894] sm:block" />
        </motion.div>

        <motion.h3 variants={fadeUp} className="mt-6 font-display text-4xl font-bold tracking-tight text-[#3b1d0e] sm:text-5xl lg:text-6xl">
          How We&apos;ll{" "}
          <span className="relative inline-block">
            <span className="text-gradient-orange">Work Together</span>
            {/* hand-drawn underline under "Work" */}
            <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden className="absolute -bottom-3 left-0 h-4 w-[45%]">
              <motion.path
                d="M3 14 C 50 4, 120 3, 196 9"
                fill="none"
                stroke="#ff7a1a"
                strokeWidth="4"
                strokeLinecap="round"
                variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.9, delay: 0.5, ease: "easeInOut" } } }}
              />
            </svg>
          </span>
        </motion.h3>
        <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-base text-[#7a5a45] sm:text-lg">
          A simple and transparent process to turn your ideas into reality.
        </motion.p>
      </motion.div>

      {/* steps */}
      <motion.div {...inView(0.25)} className="relative mt-10 lg:mt-12">
        {/* wavy glowing path linking the badges (wide screens); centred on the badge row at 188px */}
        <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden className="pointer-events-none absolute inset-x-0 top-[128px] hidden h-[120px] w-full lg:block">
          <defs>
            <linearGradient id="wave-line" x1="0" x2="1">
              <stop offset="0" stopColor="#ff7a1a" />
              <stop offset="0.5" stopColor="#ffb25e" />
              <stop offset="1" stopColor="#ff7a1a" />
            </linearGradient>
          </defs>
          {/* soft glow under the line */}
          <motion.path
            d={WAVE}
            fill="none"
            stroke="#ff9a4a"
            strokeOpacity="0.25"
            strokeWidth="10"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: STEP_GAP * 3 + 0.2, ease: "easeInOut" } } }}
          />
          <motion.path
            d={WAVE}
            fill="none"
            stroke="url(#wave-line)"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: STEP_GAP * 3 + 0.2, ease: "easeInOut" } } }}
          />
          {/* a spark of light keeps travelling along it once drawn */}
          <motion.g variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: STEP_GAP * 3 + 0.4 } } }}>
            <motion.path
              d={WAVE}
              pathLength="1"
              fill="none"
              stroke="#fff6e6"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="0.05 0.95"
              vectorEffect="non-scaling-stroke"
              animate={{ strokeDashoffset: [1, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
            />
          </motion.g>
        </svg>

        <ol className="relative grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
          {process.map((p, i) => (
            <ProcessStep key={p.step} step={p} index={i} />
          ))}
        </ol>
      </motion.div>
    </div>
  );
}

/* ---------------- section ---------------- */

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-brand-light-gray py-24 text-brand-black lg:py-32">
      {/* depth layers: grid drifts slowly, glows faster */}
      <Parallax distance={50} aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid-light mask-radial" />
      </Parallax>
      <Parallax distance={140} aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2">
        <motion.div
          className="h-80 w-[40rem] rounded-full bg-brand-orange/15 blur-3xl"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </Parallax>
      <Parallax distance={-160} aria-hidden className="pointer-events-none absolute -right-32 bottom-1/4">
        <div className="h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl" />
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tone="light"
          eyebrow="Services"
          title="How I"
          accent="Help You"
          description="Clients first, scalable code — from the first wireframe to a production system your team can own."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((s, i) => (
            // right column floats at a different depth (desktop only); each card animates as it enters view
            <Parallax key={s.title} distance={i % 2 ? 70 : 20} desktopOnly className="h-full">
              <FloatIn from={CARD_FROM[i % CARD_FROM.length]} delay={(i % 2) * 0.15}>
                <ServiceCard service={s} index={i} />
              </FloatIn>
            </Parallax>
          ))}
        </div>

        <ProcessSection />
      </div>
    </section>
  );
}
