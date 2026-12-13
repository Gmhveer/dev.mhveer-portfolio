import { useRef } from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/unlumen-ui/text-reveal";
import { fadeUp, inView, stagger } from "./motion-presets";
import { useParallax } from "./parallax";

/**
 * Eyebrow + uppercase display title (with an orange accent word) + blur-in description.
 * align: "center" | "split" (title left, description right on desktop)
 * parallax: drift distance in px as the heading scrolls past (0 to disable)
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  tone = "dark",
  parallax = 50,
  className,
}) {
  const light = tone === "light";
  const ref = useRef(null);
  const y = useParallax(ref, parallax);

  const titleNode = (
    <motion.h2
      variants={fadeUp}
      className={cn(
        "mt-3 font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl lg:text-6xl",
        light ? "text-brand-black" : "text-white",
      )}
    >
      {title} {accent && <span className="text-gradient-orange">{accent}</span>}
    </motion.h2>
  );

  const eyebrowNode = (
    <motion.span
      variants={fadeUp}
      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange"
    >
      <span className="h-px w-6 bg-brand-orange" />
      {eyebrow}
    </motion.span>
  );

  const descriptionNode = description && (
    <TextReveal
      text={description}
      staggerDelay={0.018}
      duration={0.45}
      className={cn("text-base sm:text-lg", light ? "text-neutral-600" : "text-neutral-400")}
    />
  );

  if (align === "split") {
    return (
      <motion.div
        ref={ref}
        style={{ y }}
        {...inView(0.4)}
        variants={stagger(0.12)}
        className={cn("mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end", className)}
      >
        <div>
          {eyebrowNode}
          {titleNode}
        </div>
        <div className="max-w-md">{descriptionNode}</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      {...inView(0.4)}
      variants={stagger(0.12)}
      className={cn("mx-auto mb-16 max-w-2xl text-center", className)}
    >
      {eyebrowNode}
      {titleNode}
      {descriptionNode && <div className="mt-4">{descriptionNode}</div>}
    </motion.div>
  );
}
