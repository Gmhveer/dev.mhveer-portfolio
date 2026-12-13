import * as React from "react";
import { cn } from "@/lib/utils";

// Unlumen UI — Progressive Blur (side: "top" | "bottom" | "left" | "right")

const IS_HORIZONTAL = { top: false, bottom: false, left: true, right: true };

// Gradient goes FROM the edge (opaque) TO the content (transparent)
const FADE_DIR = {
  top: "to bottom",
  bottom: "to top",
  left: "to right",
  right: "to left",
};

const POSITION_STYLE = {
  top: { top: 0, left: 0 },
  bottom: { bottom: 0, left: 0 },
  left: { top: 0, left: 0 },
  right: { top: 0, right: 0 },
};

export const ProgressiveBlur = React.memo(function ProgressiveBlur({
  side = "bottom",
  strength = 4,
  size = "160px",
  tint = true,
  tintStrength = 1,
  className,
  style,
  ...props
}) {
  const isHorizontal = IS_HORIZONTAL[side];
  const fadeDir = FADE_DIR[side];
  const sizeValue = typeof size === "number" ? `${size}px` : size;

  const sizeStyle = isHorizontal
    ? { width: sizeValue, height: "100%" }
    : { height: sizeValue, width: "100%" };

  const maskImage = `linear-gradient(${fadeDir}, black 50%, transparent 100%)`;

  const background = tint
    ? `linear-gradient(${fadeDir}, color-mix(in oklch, var(--background) ${Math.round(tintStrength * 100)}%, transparent) 0%, transparent 100%)`
    : undefined;

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute z-10", className)}
      style={{
        ...sizeStyle,
        ...POSITION_STYLE[side],
        background,
        maskImage,
        WebkitMaskImage: maskImage,
        backdropFilter: `blur(${strength}px)`,
        WebkitBackdropFilter: `blur(${strength}px)`,
        willChange: "backdrop-filter",
        ...style,
      }}
      {...props}
    />
  );
});
