import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Card with a soft radial "spotlight" that follows the cursor, plus a glowing border.
 * Pass `as` to change the element; extra props go to the motion element.
 */
export function SpotlightCard({
  children,
  className,
  color = "rgba(255, 90, 0, 0.16)",
  borderColor = "rgba(255, 90, 0, 0.55)",
  size = 380,
  as = "div",
  ...props
}) {
  const ref = useRef(null);
  const mx = useMotionValue(-size);
  const my = useMotionValue(-size);
  const x = useSpring(mx, { stiffness: 350, damping: 35 });
  const y = useSpring(my, { stiffness: 350, damping: 35 });

  const glow = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 70%)`;
  const ring = useMotionTemplate`radial-gradient(${size * 0.7}px circle at ${x}px ${y}px, ${borderColor}, transparent 70%)`;

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  const handleLeave = () => {
    mx.set(-size);
    my.set(-size);
  };

  const Comp = motion[as];

  return (
    <Comp
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn("group/spot relative isolate", className)}
      {...props}
    >
      {/* glowing border: a masked layer that only shows on the 1px edge */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: ring,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: glow }}
      />
      {children}
    </Comp>
  );
}
