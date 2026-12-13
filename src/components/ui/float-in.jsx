import { useRef } from "react";
import { motion, useInView } from "motion/react";

import { cn } from "@/lib/utils";

/** Where a card starts before floating into place (px / degrees). */
export const FLOAT_FROM = {
  left: { x: -280, y: 0, rotate: -7 },
  right: { x: 280, y: 0, rotate: 7 },
  top: { x: 0, y: -200, rotate: -4 },
  bottom: { x: 0, y: 220, rotate: 4 },
  topLeft: { x: -240, y: -150, rotate: -10 },
  topRight: { x: 240, y: -150, rotate: 10 },
  bottomLeft: { x: -240, y: 170, rotate: 9 },
  bottomRight: { x: 240, y: 170, rotate: -9 },
};

const floatIn = {
  hidden: ({ from }) => ({
    opacity: 0,
    ...from,
    scale: 0.85,
    filter: "blur(10px)",
    // leaving view: drift back out quickly, ready to float in again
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
      default: { type: "spring", stiffness: 55, damping: 14, mass: 1, delay },
      opacity: { duration: 0.6, delay },
      filter: { duration: 0.8, delay },
    },
  }),
};

/**
 * Floats its child in from a direction each time it scrolls into view, and back out
 * when it leaves. The `show` / `hidden` labels propagate, so variant-driven children
 * (previews, illustrations) replay with it.
 *
 * The in-view check watches the outer, untransformed box: the card itself starts
 * hundreds of pixels to one side, where it might never count as "in view".
 */
export function FloatIn({ from = "bottom", delay = 0, amount = 0.2, once = false, className, children }) {
  const ref = useRef(null);
  const shown = useInView(ref, { amount, once });

  return (
    <div ref={ref} className={cn("h-full", className)}>
      <motion.div
        custom={{ from: FLOAT_FROM[from] ?? from, delay }}
        variants={floatIn}
        initial="hidden"
        animate={shown ? "show" : "hidden"}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
