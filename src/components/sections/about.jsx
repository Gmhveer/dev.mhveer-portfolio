import { useCallback, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Briefcase, Download, GraduationCap, MapPin, Rocket } from "lucide-react";

import { cn } from "@/lib/utils";
import { about, journey, profile } from "@/data/portfolio";
import { MagneticButton } from "@/components/unlumen-ui/magnetic-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { Parallax } from "@/components/ui/parallax";
import { EASE_OUT, fadeUp, inView } from "@/components/ui/motion-presets";

const ICONS = { work: Briefcase, education: GraduationCap, launch: Rocket };
const HOVER_SPRING = { type: "spring", stiffness: 300, damping: 22 };
const SLIDE_SPRING = { type: "spring", stiffness: 70, damping: 16, mass: 1 };

/** Slide in from `from` (-1 = left, 1 = right) with a soft blur, after `delay` seconds. */
const slideIn = (from, delay = 0, extra = {}) => ({
  hidden: { opacity: 0, x: from * 140, filter: "blur(8px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: {
      x: { ...SLIDE_SPRING, delay },
      opacity: { duration: 0.5, ease: EASE_OUT, delay },
      filter: { duration: 0.7, ease: EASE_OUT, delay },
      ...extra,
    },
  },
});

// bio card: slides in from the left, then its contents fade up one after another
const bioCardIn = slideIn(-1, 0, { staggerChildren: 0.08, delayChildren: 0.35 });

/**
 * Hands out stagger delays to timeline cards: cards that scroll into view together
 * come in one by one, a card that arrives alone animates right away. The first
 * batch waits a beat so the bio card on the left leads.
 */
function useStaggerQueue(step = 0.2, lead = 0.3) {
  const q = useRef({ at: 0, n: 0, first: true });
  return useCallback(() => {
    const now = performance.now();
    if (now - q.current.at > 400) {
      q.current.first = q.current.at === 0;
      q.current.n = 0;
    }
    q.current.at = now;
    return (q.current.first ? lead : 0) + q.current.n++ * step;
  }, [step, lead]);
}

function BioCard() {
  return (
    <motion.aside
      {...inView(0.2)}
      variants={bioCardIn}
      className="relative overflow-hidden rounded-3xl border border-brand-border bg-brand-surface p-6 sm:p-8 lg:sticky lg:top-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-60 mask-radial" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(255,90,0,0.16),transparent_55%)]"
      />

      <motion.div variants={fadeUp} className="relative flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-orange to-brand-orange-hover">
          <img
            src={profile.photo}
            alt=""
            width={profile.photoWidth}
            height={profile.photoHeight}
            loading="lazy"
            className="absolute inset-x-0 top-1 h-[150%] w-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="font-display text-2xl font-bold text-white">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="text-sm text-neutral-400">{profile.role}</p>
          <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-neutral-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to new projects
          </p>
        </div>
      </motion.div>

      <div className="relative mt-6 space-y-4">
        {about.bio.map((p) => (
          <motion.p key={p} variants={fadeUp} className="text-[15px] leading-relaxed text-neutral-300">
            {p}
          </motion.p>
        ))}
      </div>

      <motion.dl variants={fadeUp} className="relative mt-6 grid grid-cols-2 gap-3">
        {about.facts.map((f) => (
          <motion.div
            key={f.label}
            whileHover={{ y: -3 }}
            transition={HOVER_SPRING}
            className="rounded-xl border border-brand-border bg-brand-black/70 px-4 py-3 transition-colors hover:border-brand-orange/50"
          >
            <dt className="text-[10px] font-semibold tracking-[0.18em] text-neutral-500 uppercase">{f.label}</dt>
            <dd className="mt-1 text-sm font-semibold text-white">{f.value}</dd>
          </motion.div>
        ))}
      </motion.dl>

      <motion.div variants={fadeUp} className="relative mt-7 flex flex-wrap items-center gap-4">
        <MagneticButton
          href={profile.resume}
          download="Mahavir-Kumar-Resume.docx"
          variant="brand"
          strength={0.3}
          className="group h-11 rounded-full px-6 font-semibold"
        >
          Get My Resume
          <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        </MagneticButton>
        <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500">
          <MapPin className="h-3.5 w-3.5 text-brand-orange" />
          {profile.location}
        </span>
      </motion.div>
    </motion.aside>
  );
}

function JourneyItem({ item, nextDelay }) {
  const [delay, setDelay] = useState(null);
  const Icon = ICONS[item.type] ?? Briefcase;

  return (
    <motion.li
      initial="hidden"
      animate={delay === null ? "hidden" : "show"}
      variants={slideIn(1, delay ?? 0)}
      viewport={{ once: true, amount: 0.25 }}
      onViewportEnter={() => delay === null && setDelay(nextDelay())}
      className="relative"
    >
      {/* node on the timeline track: pops in as its card lands */}
      <motion.span
        aria-hidden
        variants={{
          hidden: { scale: 0.3, opacity: 0 },
          show: {
            scale: 1,
            opacity: 1,
            transition: { type: "spring", stiffness: 260, damping: 14, delay: (delay ?? 0) + 0.3 },
          },
        }}
        className={cn(
          "absolute top-6 -left-14 flex h-10 w-10 items-center justify-center rounded-full border bg-brand-black sm:-left-16 sm:h-12 sm:w-12",
          item.current
            ? "border-brand-orange text-brand-orange shadow-orange-glow"
            : "border-brand-border text-neutral-400",
        )}
      >
        {item.current && (
          <span className="absolute inset-0 animate-ping rounded-full border border-brand-orange/60" />
        )}
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
      </motion.span>

      <SpotlightCard
        whileHover={{ y: -4 }}
        transition={HOVER_SPRING}
        className={cn(
          "rounded-2xl bg-brand-surface p-6 transition-colors",
          item.current ? "border border-brand-orange/50" : "border border-brand-border",
        )}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute top-3 right-5 font-display text-6xl font-bold text-white/[0.04] transition-colors duration-500 group-hover/spot:text-brand-orange/15"
        >
          {item.startYear}
        </span>

        <div className="relative flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-semibold tracking-wider text-brand-orange">{item.period}</span>
          {item.current && (
            <span className="rounded-full bg-brand-orange/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-brand-orange uppercase">
              Now
            </span>
          )}
        </div>

        <h3 className="relative mt-3 font-display text-xl font-bold text-white">{item.role}</h3>
        <p className="relative mt-0.5 text-sm text-neutral-300">
          {item.org}
          {item.mode && <span className="text-neutral-500"> · {item.mode}</span>}
        </p>
        {item.summary && <p className="relative mt-3 text-sm leading-relaxed text-neutral-400">{item.summary}</p>}

        {item.highlights?.length > 0 && (
          <ul className="relative mt-4 space-y-2">
            {item.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-neutral-400">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-orange" />
                {h}
              </li>
            ))}
          </ul>
        )}

        {item.tags && (
          <ul className="relative mt-4 flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-brand-border bg-brand-black px-3 py-1 text-xs font-medium text-neutral-300 transition-colors group-hover/spot:border-neutral-700"
              >
                {t}
              </li>
            ))}
          </ul>
        )}
      </SpotlightCard>
    </motion.li>
  );
}

function Timeline() {
  const ref = useRef(null);
  // the orange line fills as the list scrolls through the middle of the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const cometTop = useTransform(progress, (p) => `${p * 100}%`);
  const nextDelay = useStaggerQueue();

  return (
    <ol ref={ref} aria-label="Career journey" className="relative space-y-6 pl-14 sm:pl-16">
      <span aria-hidden className="absolute top-2 bottom-2 left-5 w-0.5 -translate-x-1/2 rounded-full bg-brand-border sm:left-6" />
      <span aria-hidden className="absolute top-2 bottom-2 left-5 w-0.5 -translate-x-1/2 sm:left-6">
        <motion.span
          style={{ scaleY: progress }}
          className="absolute inset-0 origin-top rounded-full bg-gradient-to-b from-brand-orange-hover via-brand-orange to-brand-orange shadow-[0_0_12px_rgba(255,90,0,0.7)]"
        />
        <motion.span
          style={{ top: cometTop }}
          className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange shadow-[0_0_14px_4px_rgba(255,90,0,0.55)]"
        />
      </span>

      {journey.map((item) => (
        <JourneyItem key={item.period + item.role} item={item} nextDelay={nextDelay} />
      ))}
    </ol>
  );
}

export function About() {
  return (
    // overflow-x-clip (not hidden) so the sticky bio card keeps sticking
    <section id="about" className="relative isolate overflow-x-clip border-t border-brand-border/70 bg-background py-24 lg:py-32">
      <Parallax distance={70} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="h-full w-full bg-grid opacity-50 mask-radial" />
      </Parallax>
      <Parallax distance={170} aria-hidden className="pointer-events-none absolute top-20 -right-40 -z-10">
        <div className="h-[28rem] w-[28rem] rounded-full bg-brand-orange/10 blur-3xl" />
      </Parallax>
      <Parallax distance={-130} aria-hidden className="pointer-events-none absolute bottom-0 -left-32 -z-10">
        <div className="h-80 w-80 rounded-full bg-brand-orange/[0.07] blur-3xl" />
      </Parallax>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="split"
          eyebrow="About Me"
          title="Bio &"
          accent="Career Journey"
          description=""
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:self-stretch">
            <BioCard />
          </div>
          <Parallax distance={30} desktopOnly className="lg:col-span-7">
            <Timeline />
          </Parallax>
        </div>
      </div>
    </section>
  );
}
