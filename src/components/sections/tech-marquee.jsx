import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { marqueeTech } from "@/data/portfolio";
import { Parallax } from "@/components/ui/parallax";

function Row({ items, reverse = false, duration = 45, drift = 0 }) {
  // three identical copies each slide by exactly their own width, so the loop is seamless;
  // the whole track also shifts sideways with scroll (drift px), each row in its own direction
  return (
    <div
      className="group flex overflow-hidden mask-fade-x"
      style={{ "--marquee-duration": `${duration}s` }}
    >
      <Parallax axis="x" distance={drift} className="flex shrink-0">
      {[0, 1, 2].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy > 0}
          className={cn(
            "flex shrink-0 animate-marquee items-center gap-4 pr-4 group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {items.map((t) => (
            <li
              key={t}
              className="flex items-center gap-4 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-neutral-500 transition-colors hover:text-white sm:text-2xl"
            >
              {t}
              <span className="h-1.5 w-1.5 rotate-45 bg-brand-orange" />
            </li>
          ))}
        </ul>
      ))}
      </Parallax>
    </div>
  );
}

export function TechMarquee() {
  const half = Math.ceil(marqueeTech.length / 2);
  return (
    <motion.section
      aria-label="Technologies I work with"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative space-y-4 border-y border-brand-border/70 bg-brand-surface/40 py-8"
    >
      <Row items={marqueeTech.slice(0, half)} duration={40} drift={-120} />
      <Row items={marqueeTech.slice(half)} reverse duration={45} drift={120} />
    </motion.section>
  );
}
