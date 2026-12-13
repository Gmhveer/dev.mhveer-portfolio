import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";

import { profile } from "@/data/portfolio";
import { Tilt } from "@/components/unlumen-ui/tilt";
import { EASE_OUT } from "@/components/ui/motion-presets";

const float = (distance = 8, duration = 5, delay = 0) => ({
  animate: { y: [0, -distance, 0] },
  transition: { duration, delay, repeat: Infinity, ease: "easeInOut" },
});

const spin = (duration, reverse = false) => ({
  animate: { rotate: reverse ? -360 : 360 },
  transition: { duration, repeat: Infinity, ease: "linear" },
});

const BADGE_TEXT = "OPEN TO WORK • LET'S BUILD • HIRE ME • ";

function RotatingBadge({ still }) {
  return (
    <a
      href="#contact"
      aria-label="Hire me — go to contact"
      className="group relative flex h-28 w-28 items-center justify-center rounded-full border border-brand-border bg-brand-black/85 shadow-2xl backdrop-blur-md transition-colors hover:border-brand-orange sm:h-32 sm:w-32"
    >
      <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full text-neutral-300" {...(still ? {} : spin(16))}>
        <defs>
          <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fill="currentColor" fontSize="8.6" fontWeight="600" fontFamily="Space Grotesk, Inter, sans-serif">
          <textPath href="#badge-circle" textLength="230" lengthAdjust="spacing">
            {BADGE_TEXT}
          </textPath>
        </text>
      </motion.svg>
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-orange text-on-brand shadow-orange-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-45">
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </a>
  );
}

export function HeroPortrait() {
  const reduce = useReducedMotion();
  const loop = (preset) => (reduce ? {} : preset);

  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:max-w-[28rem]">
      {/* ambient glow behind the frame */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-10%] top-[8%] bottom-[10%] -z-10 rounded-full bg-brand-orange/25 blur-[90px]"
        {...loop({
          animate: { opacity: [0.6, 1, 0.6], scale: [0.95, 1.05, 0.95] },
          transition: { duration: 7, repeat: Infinity, ease: "easeInOut" },
        })}
      />

      {/* orbit ring around the head */}
      <div aria-hidden className="pointer-events-none absolute top-[-6%] left-1/2 -z-10 aspect-square w-[118%] -translate-x-1/2">
        <motion.div
          className="relative h-full w-full rounded-full border border-dashed border-white/10"
          {...loop(spin(40, true))}
        >
          <span className="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-brand-orange shadow-orange-glow" />
          <span className="absolute top-[8%] right-[18%] h-1.5 w-1.5 rounded-full bg-white/60" />
        </motion.div>
      </div>

      <Tilt rotationFactor={4} springOptions={{ stiffness: 120, damping: 20 }} className="relative will-change-transform">
        <div className="relative aspect-[3/4]">
          {/* cutout portrait */}
          <motion.img
            src={profile.photo}
            width={profile.photoWidth}
            height={profile.photoHeight}
            alt={`Portrait of ${profile.firstName} ${profile.lastName}`}
            loading="eager"
            fetchPriority="high"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.06 }}
            transition={{
              duration: 1.2,
              ease: EASE_OUT,
              delay: 0.45,
              // hover zoom responds instantly, without the entrance delay
              scale: { type: "spring", stiffness: 220, damping: 22 },
            }}
            style={{ originY: 1 }}
            className="absolute inset-0 h-full w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_82%,transparent_99%)]"
          />

          {/* location tag */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6, ease: EASE_OUT }}
            className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-brand-black/70 px-4 py-2 whitespace-nowrap shadow-xl backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-brand-orange" />
            <span className="text-xs font-medium text-neutral-200">{profile.location}</span>
          </motion.div>
        </div>
      </Tilt>


      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 140, damping: 16 }}
        className="absolute top-[52%] -left-4 hidden sm:block lg:-left-12"
      >
        <motion.div
          {...loop(float(6, 5.5, 0.8))}
          className="flex items-center gap-2.5 rounded-full border border-brand-orange/40 bg-brand-surface/90 px-4 py-2.5 shadow-orange-sm backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <p className="text-xs font-semibold text-white">Available for work</p>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ delay: 1.7, type: "spring", stiffness: 160, damping: 14 }}
        className="absolute -bottom-8 -left-6 sm:-left-12"
      >
        <RotatingBadge still={reduce} />
      </motion.div>
    </div>
  );
}
