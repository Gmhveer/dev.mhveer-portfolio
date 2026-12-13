import { motion } from "motion/react";
import { CalendarCheck, RotateCcw, Send } from "lucide-react";

import { EASE_OUT } from "@/components/ui/motion-presets";

/* ---------- submit button contents ---------- */

/** Idle: label + paper plane that leans forward on hover. Sending: the plane keeps taking off. */
export function SendLabel({ sending }) {
  if (!sending) {
    return (
      <motion.span
        key="idle"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="group/send flex items-center gap-2"
      >
        Send Message
        <Send className="h-4 w-4 transition-transform duration-300 group-hover/send:translate-x-1 group-hover/send:-translate-y-0.5 group-hover/send:rotate-12" />
      </motion.span>
    );
  }
  return (
    <motion.span
      key="sending"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-center gap-3"
    >
      {/* plane launches up and out to the right, then re-enters from the left */}
      <span className="relative h-5 w-7 overflow-hidden">
        <motion.span
          className="absolute inset-0 flex items-center justify-center"
          animate={{ x: [-22, 0, 0, 26], y: [10, 0, 0, -12], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.1, times: [0, 0.3, 0.55, 1], repeat: Infinity, ease: "easeInOut" }}
        >
          <Send className="h-4 w-4" />
        </motion.span>
      </span>
      Sending
      <span className="flex gap-0.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1 w-1 rounded-full bg-current"
            animate={{ opacity: [0.25, 1, 0.25], y: [0, -3, 0] }}
            transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </span>
    </motion.span>
  );
}

/* ---------- success panel ---------- */

const FLIGHT = "M8 96 C 52 100, 64 26, 112 44 S 178 116, 218 70 S 262 14, 300 10";
const CONFETTI = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1);
  const dist = 58 + (i % 3) * 14;
  return {
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: i % 3 === 0 ? 7 : 5,
    round: i % 2 === 0,
    color: ["#FF5A00", "#FFB27A", "#E65100", "#22C55E"][i % 4],
  };
});

const rise = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease: EASE_OUT },
});

/** Shown over the form once the message is delivered: plane flight → check → thanks. */
export function SentPanel({ name, email, booking, onReset }) {
  const first = name.trim().split(/\s+/)[0];
  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
      className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center"
    >
      {/* the paper plane takes off along a dashed contrail */}
      <div className="relative h-[110px] w-[300px] max-w-full" aria-hidden>
        <svg viewBox="0 0 300 110" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            {/* the dashed trail is revealed by a solid mask that draws in step with the plane */}
            <mask id="sent-trail" maskUnits="userSpaceOnUse" x="-10" y="-10" width="320" height="130">
              <motion.path
                d={FLIGHT}
                fill="none"
                stroke="#fff"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, ease: [0.45, 0, 0.25, 1] }}
              />
            </mask>
          </defs>
          <path
            d={FLIGHT}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="2 7"
            strokeLinecap="round"
            mask="url(#sent-trail)"
            className="text-brand-orange/70"
          />
        </svg>
        <motion.div
          className="absolute top-0 left-0 text-brand-orange"
          style={{ offsetPath: `path("${FLIGHT}")`, offsetRotate: "auto 45deg" }}
          initial={{ offsetDistance: "0%", opacity: 0, scale: 0.6 }}
          animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0], scale: [0.6, 1.15, 1, 0.7] }}
          transition={{ duration: 1.3, ease: [0.45, 0, 0.25, 1], times: [0, 0.12, 0.85, 1] }}
        >
          <Send className="h-7 w-7 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_14px_rgba(255,90,0,0.45)]" />
        </motion.div>
      </div>

      {/* success badge */}
      <div className="relative -mt-3 h-24 w-24" aria-hidden>
        {CONFETTI.map((c, i) => (
          <motion.span
            key={i}
            className="absolute top-1/2 left-1/2"
            style={{
              width: c.size,
              height: c.size,
              marginLeft: -c.size / 2,
              marginTop: -c.size / 2,
              background: c.color,
              borderRadius: c.round ? 999 : 2,
            }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0, rotate: 0 }}
            animate={{ x: c.x, y: c.y, opacity: [0, 1, 1, 0], scale: [0, 1.2, 1, 0.6], rotate: 180 }}
            transition={{ duration: 1.1, delay: 1.15, ease: "easeOut", times: [0, 0.2, 0.7, 1] }}
          />
        ))}
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-brand-orange"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.7], opacity: [0.7, 0] }}
          transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
        />
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-orange to-[#E65100] shadow-[0_14px_40px_-8px_rgba(255,90,0,0.6)]"
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.95 }}
        >
          <svg viewBox="0 0 96 96" className="h-full w-full">
            <motion.circle
              cx="48"
              cy="48"
              r="38"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
            />
            <motion.path
              d="M31 49 l12 12 l23 -25"
              fill="none"
              stroke="#fff"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, delay: 1.3, ease: [0.65, 0, 0.35, 1] }}
            />
          </svg>
        </motion.div>
      </div>

      <motion.h3 {...rise(1.45)} className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
        Message sent{first ? `, ${first}` : ""}!
      </motion.h3>
      <motion.p {...rise(1.55)} className="mt-2 max-w-sm text-sm text-neutral-400">
        Thanks for reaching out. I'll reply to <span className="font-medium text-white">{email}</span> within 24
        hours.
      </motion.p>
      <motion.p
        {...rise(1.65)}
        className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-brand-border px-4 py-2 text-xs text-neutral-400"
      >
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <CalendarCheck className="h-4 w-4 text-brand-orange" /> Requested call:
        </span>
        <span className="font-semibold whitespace-nowrap text-white">{booking}</span>
      </motion.p>
      <motion.button
        {...rise(1.8)}
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-orange transition-colors hover:text-white"
      >
        <RotateCcw className="h-4 w-4" /> Send another message
      </motion.button>
    </motion.div>
  );
}
