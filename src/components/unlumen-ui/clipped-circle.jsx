import * as React from "react";
import { motion, useMotionValue } from "motion/react";

import { cn } from "@/lib/utils";

// Unlumen UI — Clipped Circle (hover radial reveal that follows the cursor)
//
// Performance-tuned port: the original stored the cursor position in React state and
// moved the circle with `left`/`top`, re-rendering and re-laying-out on every mousemove.
// Here the position lives in motion values and is applied as a GPU transform, so a
// mousemove costs no React render and no layout. Only enter/leave touch React state.
// `blendMode` defaults to "normal": mix-blend-mode inside a 3D-tilted card is very
// expensive for the browser to composite.
function ClippedCircle({
  className,
  circleClassName = "bg-white/20",
  circleSize = 400,
  blendMode = "normal",
}) {
  const containerRef = React.useRef(null);
  const [isHovered, setIsHovered] = React.useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  React.useEffect(() => {
    const container = containerRef.current;
    const parent = container?.parentElement;
    if (!parent) return;

    const place = (e) => {
      const rect = parent.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
    };

    const handleEnter = (e) => {
      place(e);
      setIsHovered(true);
    };
    const handleLeave = () => setIsHovered(false);

    parent.addEventListener("pointerenter", handleEnter);
    parent.addEventListener("pointermove", place, { passive: true });
    parent.addEventListener("pointerleave", handleLeave);

    return () => {
      parent.removeEventListener("pointerenter", handleEnter);
      parent.removeEventListener("pointermove", place);
      parent.removeEventListener("pointerleave", handleLeave);
    };
  }, [x, y]);

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <motion.div
        className={cn("pointer-events-none absolute top-0 left-0 rounded-full", circleClassName)}
        style={{
          x,
          y,
          width: circleSize,
          height: circleSize,
          marginLeft: -circleSize / 2,
          marginTop: -circleSize / 2,
          mixBlendMode: blendMode,
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: isHovered ? 1 : 0, opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      />
    </div>
  );
}

export { ClippedCircle };
