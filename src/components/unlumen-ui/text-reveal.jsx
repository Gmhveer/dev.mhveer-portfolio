import * as React from "react";
import { motion, useInView } from "motion/react";

import { cn } from "@/lib/utils";

// Unlumen UI — Text Reveal (word/char blur-in when scrolled into view)
export function TextReveal({
  text,
  as: Tag = "p",
  splitBy = "words",
  staggerDelay = 0.05,
  duration = 0.5,
  once = true,
  className,
}) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once, margin: "0px 0px -10% 0px" });

  const units =
    splitBy === "words"
      ? text
          .split(/\s+/)
          .map((w, i, arr) => (i < arr.length - 1 ? w + " " : w))
      : text.split("");

  return (
    <Tag ref={ref} className={cn("leading-relaxed", className)} aria-label={text}>
      {units.map((unit, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          initial={{ opacity: 0.1, filter: "blur(8px)" }}
          animate={
            isInView
              ? { opacity: 1, filter: "blur(0px)" }
              : { opacity: 0.1, filter: "blur(8px)" }
          }
          transition={{ duration, delay: i * staggerDelay, ease: "easeOut" }}
          style={{ display: "inline-block" }}
          className="will-change-[opacity,filter]"
        >
          {unit}
        </motion.span>
      ))}
    </Tag>
  );
}
