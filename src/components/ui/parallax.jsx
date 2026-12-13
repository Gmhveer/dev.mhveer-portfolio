import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

const SPRING = { stiffness: 120, damping: 30, mass: 0.4 };

/** True while the viewport is at least `px` wide. */
export function useMinWidth(px) {
  const query = `(min-width: ${px}px)`;
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatch(e.matches);
    setMatch(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return match;
}

/**
 * Scroll-linked drift for `ref`: a motion value that travels from +distance to -distance (px)
 * while the element crosses the viewport. Positive distance = moves slower than the page
 * (feels further away); negative = moves faster (feels closer). 0 when reduced motion is on.
 */
export function useParallax(ref, distance = 60) {
  const reduce = useReducedMotion();
  const dist = useRef(distance);
  dist.current = reduce ? 0 : distance;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const raw = useTransform(scrollYProgress, (p) => dist.current * (1 - 2 * p));
  return useSpring(raw, SPRING);
}

/**
 * Wrapper that drifts its children on scroll.
 * axis: "y" (default) or "x". desktopOnly: no drift below 1024px, for side-by-side
 * columns that would collide once stacked on small screens.
 */
export function Parallax({ children, distance = 60, axis = "y", desktopOnly = false, className, style, ...props }) {
  const ref = useRef(null);
  const desktop = useMinWidth(1024);
  const value = useParallax(ref, desktopOnly && !desktop ? 0 : distance);

  return (
    <motion.div ref={ref} className={className} style={{ ...style, [axis]: value }} {...props}>
      {children}
    </motion.div>
  );
}
