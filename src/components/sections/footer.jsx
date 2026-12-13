import { useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { ArrowUp, Mail } from "lucide-react";

import { brand, navLinks, socials } from "@/data/portfolio";
import { AuroraBars } from "@/components/unlumen-ui/aurora-bars";
import { Dock } from "@/components/unlumen-ui/dock";
import { socialIcons } from "@/components/ui/icons";
import { Parallax } from "@/components/ui/parallax";
import { EASE_OUT } from "@/components/ui/motion-presets";

const dockItems = [
  ...socials.map((s, i) => {
    const Icon = socialIcons[s.key];
    return {
      label: s.label,
      href: s.href,
      external: true,
      icon: <Icon />,
      separator: i === socials.length - 1,
    };
  }),
  { label: "Email me", href: `mailto:${brand.email}`, icon: <Mail /> },
  { label: "Back to top", href: "#home", icon: <ArrowUp /> },
];

// 9 dock items at 44px don't fit a phone, so the dock shrinks below the sm breakpoint
const smallQuery = "(max-width: 639px)";
const subscribe = (cb) => {
  const mq = window.matchMedia(smallQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useSmallScreen = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(smallQuery).matches, () => false);

export function Footer() {
  const small = useSmallScreen();
  return (
    <footer className="relative overflow-hidden border-t border-brand-border bg-brand-black">
      {/* Unlumen Aurora Bars, re-coloured to the brand orange */}
      <Parallax distance={-50} className="absolute inset-x-0 -bottom-12 h-[29rem] opacity-60">
        <AuroraBars
          barCount={36}
          colors={["#FF5A00", "#E65100", "#7A2A00", "#2A1206", "#0B0B0D00"]}
          background="#0B0B0D"
          vignette="#0B0B0Df2"
          maxHeightRatio={0.85}
          minHeightRatio={0.12}
          speed={0.45}
          gap={4}
          blur={2}
        />
      </Parallax>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-black via-brand-black/70 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* the wordmark rises into place as the page bottoms out */}
          <Parallax distance={110}>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
              className="font-display text-[clamp(3rem,12vw,9rem)] leading-none font-bold tracking-tighter text-white/90"
            >
              <span className="text-brand-orange">{brand.mark}</span> {brand.name}
            </motion.p>
          </Parallax>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-4 max-w-md text-neutral-400"
          >
            Robust backends. Beautiful frontends. Shipped on time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45, type: "spring", stiffness: 160, damping: 18 }}
            className="mt-10"
          >
            <Dock
              items={dockItems}
              iconSize={small ? 30 : 44}
              magnification={small ? 1.35 : 1.7}
              gap={small ? 4 : 6}
              className="bg-brand-surface/80"
            />
          </motion.div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-border/80 bg-brand-black/75 px-5 py-4 text-sm text-neutral-400 backdrop-blur-md sm:flex-row">
          <p>
            <span className="font-display font-bold text-brand-orange">{brand.mark}</span>{" "}
            <span className="font-medium text-neutral-300">{brand.name}</span> • © {new Date().getFullYear()} All
            rights reserved.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.slice(1).map((l) => (
              <a key={l.id} href={`#${l.id}`} className="transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
