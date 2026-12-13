import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

import { cn } from "@/lib/utils";
import { heroStats, profile } from "@/data/portfolio";
import { MagneticButton } from "@/components/unlumen-ui/magnetic-button";
import { ScrambleText } from "@/components/unlumen-ui/scramble-text";
import { ShimmeringText } from "@/components/unlumen-ui/shimmering-text";
import { CountUp } from "@/components/unlumen-ui/count-up";
import { EASE_OUT, fadeUp, stagger } from "@/components/ui/motion-presets";
import { HeroFrames } from "./hero-frames";

/*
 * Scroll story (p = hero scroll progress, 0 → 1, over ~3 screens of scrolling):
 *   0    – 0.32  chapter 1: name + designation beside the subject, who stands in profile
 *   0.32 – 0.44  the subject turns to camera; chapter 1 lifts away
 *   0.44 – 1     chapter 2: intro, actions and stats on either side of the subject
 * The clip itself plays across 0 – FRAMES_END and holds its last frame after that.
 */
const FRAMES_END = 0.86;

// Name lines fly in from opposite sides of the screen (from: 1 = right, -1 = left),
// shedding blur and skew, and settle with a soft spring.
const slideIn = {
  hidden: (from) => ({ x: `${from * 70}vw`, skewX: from * -14, opacity: 0, filter: "blur(12px)" }),
  show: {
    x: 0,
    skewX: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      x: { type: "spring", stiffness: 60, damping: 15, mass: 1 },
      skewX: { type: "spring", stiffness: 90, damping: 12 },
      opacity: { duration: 0.5, ease: EASE_OUT },
      filter: { duration: 0.8, ease: EASE_OUT },
    },
  },
};

function SlideLine({ from, children }) {
  return (
    <motion.span custom={from} variants={slideIn} className="block pb-1 will-change-transform">
      {children}
    </motion.span>
  );
}

const letterSpring = { type: "spring", stiffness: 420, damping: 14 };

/** Splits a word into letters that pop up and grow under the cursor (or on tap). */
function HoverLetters({ text, className, hoverColor }) {
  return [...text].map((ch, i) => (
    <motion.span
      key={i}
      className={cn("inline-block cursor-default", className)}
      style={{ originY: 0.85 }}
      whileHover={{ scale: 1.22, y: -10, ...(hoverColor && { color: hoverColor }) }}
      whileTap={{ scale: 1.12, y: -4 }}
      transition={letterSpring}
    >
      {ch}
    </motion.span>
  ));
}

// frosted card that keeps text legible wherever it overlaps the clip (wide screens only)
const glass =
  "lg:rounded-3xl lg:border lg:border-[#fffaf2]/70 lg:bg-[#f7f0e5]/60 lg:p-7 lg:shadow-[0_24px_60px_-30px_rgba(60,35,15,0.4)] lg:backdrop-blur-md";

export function Hero() {
  const ref = useRef(null);
  const [phase, setPhase] = useState("intro"); // intro | turning | about

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // a light spring smooths wheel steps so the frames glide instead of jumping
  const p = useSpring(scrollYProgress, { stiffness: 180, damping: 32, mass: 0.6, restDelta: 0.0001 });
  const frame = useTransform(p, [0, FRAMES_END], [0, 1], { clamp: true });

  useMotionValueEvent(p, "change", (v) => setPhase(v < 0.3 ? "intro" : v < 0.48 ? "turning" : "about"));

  // chapter 1 lifts and blurs away as the subject turns
  const introOpacity = useTransform(p, [0.18, 0.32], [1, 0]);
  const introY = useTransform(p, [0, 0.32], [0, -90]);
  const introBlur = useTransform(p, [0.18, 0.32], ["blur(0px)", "blur(8px)"]);
  // chapter 2 rises in once they face the camera; the stats column trails slightly
  const aboutOpacity = useTransform(p, [0.44, 0.56], [0, 1]);
  const aboutY = useTransform(p, [0.44, 0.58], [70, 0]);
  const statsOpacity = useTransform(p, [0.5, 0.62], [0, 1]);
  const statsY = useTransform(p, [0.5, 0.64], [70, 0]);
  const cueOpacity = useTransform(p, [0, 0.05], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Introduction"
      style={{ "--hero-bg": "rgb(230 218 200)" }}
      className="theme-cream relative h-[380vh] bg-[var(--hero-bg)]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <HeroFrames
          progress={frame}
          onBackground={(c) => ref.current?.style.setProperty("--hero-bg", c)}
          className="absolute inset-0 h-full w-full"
        />

        <div className="relative grid h-full px-5 pt-24 pb-14 sm:px-8 lg:px-12 lg:pb-0 xl:px-16">
          {/* ---------- chapter 1: who ---------- */}
          <motion.div
            style={{ opacity: introOpacity, y: introY, filter: introBlur }}
            inert={phase !== "intro"}
            className="[grid-area:1/1] self-end lg:max-w-[47vw] lg:self-center"
          >
            <motion.div initial="hidden" animate="show" variants={stagger(0.12, 0.1)} className="space-y-5 lg:space-y-7">
              <motion.h1 variants={stagger(0.22)} className="font-display font-bold uppercase">
                <motion.span
                  variants={fadeUp}
                  className="mb-3 flex items-center gap-3 font-sans text-sm font-medium tracking-[0.35em] text-neutral-400 sm:text-base"
                >
                  <span className="h-px w-10 bg-brand-orange" />
                  Hello, I&apos;m
                </motion.span>
                <span
                  aria-hidden
                  className="block text-[3.2rem] leading-[0.88] tracking-tighter sm:text-8xl lg:text-[6.25rem] xl:text-[7.75rem]"
                >
                  <SlideLine from={1}>
                    <HoverLetters text={profile.firstName} hoverColor="#ff5a00" />
                  </SlideLine>
                  <SlideLine from={-1}>
                    {/* each letter carries its own gradient: a word-level background-clip breaks once letters transform */}
                    <HoverLetters text={profile.lastName} className="text-gradient-orange-v" />
                    <HoverLetters text="." className="text-brand-orange" />
                  </SlideLine>
                </span>
                <span className="sr-only">
                  {profile.firstName} {profile.lastName}, {profile.role}
                </span>
              </motion.h1>

              {/* designation */}
              <motion.div variants={fadeUp} aria-hidden className="flex items-center gap-4">
                <span className="font-display text-2xl font-bold tracking-tight uppercase sm:text-3xl xl:text-4xl">
                  <span className="relative inline-block">
                    {/* reserves the final width so the scramble doesn't shift layout */}
                    <span className="invisible">Full-Stack</span>
                    <span className="absolute inset-0">
                      <ScrambleText
                        text="FULL-STACK"
                        delay={1100}
                        scrambleSpeed={45}
                        characters="!<>-_\\/[]{}—=+*^?#01"
                        className="text-brand-orange"
                        scrambledClassName="text-brand-orange/60"
                      />
                    </span>
                  </span>{" "}
                  <span className="text-white">Developer</span>
                </span>
                <span className="hidden h-px max-w-40 flex-1 bg-gradient-to-r from-neutral-500/50 to-transparent sm:block" />
              </motion.div>

              <motion.p variants={fadeUp} className="font-display text-lg font-semibold sm:text-xl">
                <ShimmeringText
                  text={profile.tagline}
                  color="var(--foreground)"
                  shimmerColor="#FF5A00"
                  duration={2.6}
                  repeatDelay={1.6}
                  delay={1.2}
                />
              </motion.p>
            </motion.div>
          </motion.div>

          {/* ---------- chapter 2: what I do, either side of the subject ---------- */}
          <div
            inert={phase !== "about"}
            className="[grid-area:1/1] flex flex-col justify-end gap-5 self-end lg:flex-row lg:items-center lg:justify-between lg:self-center"
          >
            <motion.div style={{ opacity: aboutOpacity, y: aboutY }} className={cn("lg:w-[26vw] lg:max-w-md", glass)}>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-brand-orange uppercase">
                <span className="h-px w-8 bg-brand-orange" />
                {profile.role}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-300 sm:text-base lg:text-[17px]">
                {profile.intro}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <MagneticButton href="#contact" variant="brand" size="xl" className="group h-12 px-6">
                  Hire Me
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
                <MagneticButton href="#projects" variant="ghostLight" size="xl" className="h-12 px-6">
                  View My Works
                </MagneticButton>
              </div>
            </motion.div>

            <motion.div style={{ opacity: statsOpacity, y: statsY }} className={cn("lg:w-[17vw] lg:min-w-56 lg:max-w-xs", glass)}>
              <dl className="grid grid-cols-3 gap-4 border-t border-neutral-500/25 pt-5 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-neutral-500/20 lg:border-0 lg:pt-0">
                {heroStats.map((s, i) => (
                  <div key={s.label} className="flex flex-col-reverse lg:py-4 lg:first:pt-0 lg:last:pb-0">
                    <dt className="mt-0.5 text-xs text-neutral-400 lg:text-sm">{s.label}</dt>
                    <dd
                      className={cn(
                        "font-display text-2xl font-bold sm:text-3xl lg:text-5xl",
                        s.accent ? "text-brand-orange" : "text-white",
                      )}
                    >
                      {/* remounts when chapter 2 arrives, so the count runs while it is on screen */}
                      <CountUp key={phase === "about" ? "on" : "off"} to={s.value} duration={0.9} delay={0.15 + i * 0.15} />
                      {s.suffix}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 hidden items-center gap-2 border-t border-neutral-500/20 pt-4 text-sm text-neutral-400 lg:flex">
                <MapPin className="h-4 w-4 shrink-0 text-brand-orange" />
                {profile.location}
              </p>
            </motion.div>
          </div>
        </div>

        {/* progress rail: how far through the hero story you are */}
        <div aria-hidden className="absolute top-1/2 right-5 hidden -translate-y-1/2 flex-col items-center gap-3 font-mono text-[10px] text-neutral-500 lg:flex">
          01
          <span className="relative h-32 w-px overflow-hidden bg-neutral-500/30">
            <motion.span style={{ scaleY: p }} className="absolute inset-0 origin-top bg-brand-orange" />
          </span>
          02
        </div>

        {/* scroll cue, gone as soon as scrolling starts */}
        <motion.div style={{ opacity: cueOpacity }} className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
            className="flex flex-col items-center gap-2 text-[10px] font-medium tracking-[0.3em] text-neutral-500 uppercase"
          >
            Scroll
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-8 w-5 items-start justify-center rounded-full border border-neutral-500/60 pt-1.5"
            >
              <ArrowDown className="h-3 w-3" />
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
