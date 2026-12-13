import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { brand, navLinks } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";
import { MagneticButton } from "@/components/unlumen-ui/magnetic-button";

const SECTION_IDS = navLinks.map((l) => l.id);

export function Logo({ className }) {
  return (
    <a href="#home" className={cn("group flex items-center gap-2.5", className)} aria-label="Back to top">
      <motion.div
        whileHover={{ rotate: -8, scale: 1.06 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-brand-surface transition-colors group-hover:border-brand-orange group-hover:shadow-orange-sm"
      >
        <span className="font-display text-xl font-bold tracking-tighter text-brand-orange">
          {brand.mark}
        </span>
      </motion.div>
      <span className="hidden font-display text-lg font-bold tracking-tight text-brand-orange sm:inline">
        {brand.name}
      </span>
    </a>
  );
}

export function Navbar() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(() => typeof window !== "undefined" && window.scrollY > 24);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const active = useActiveSection(SECTION_IDS);

  // Glass background after the first scroll; hide when scrolling down, reveal when scrolling up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 480 && y > prev && !open);
  });

  const highlight = hovered ?? active;

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        // transparent over the cream hero at the top; dark glass bar once scrolled
        className={cn("fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5", !scrolled && "theme-cream")}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 transition-all duration-500 sm:px-5",
            scrolled
              ? "h-16 border-brand-border/80 bg-brand-black/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              : "h-20 border-transparent bg-transparent",
          )}
        >
          <Logo />

          <nav
            className="hidden items-center gap-1 rounded-full border border-brand-border/70 bg-brand-surface/60 p-1 backdrop-blur md:flex"
            onMouseLeave={() => setHovered(null)}
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onMouseEnter={() => setHovered(link.id)}
                aria-current={active === link.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  highlight === link.id ? "text-white" : "text-neutral-400 hover:text-white",
                )}
              >
                {highlight === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className={cn(
                      "absolute inset-0 -z-0 rounded-full",
                      active === link.id ? "bg-brand-orange shadow-orange-sm" : "bg-white/10",
                    )}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <MagneticButton
              href="#contact"
              variant="brand"
              strength={0.35}
              className="h-10 rounded-full px-6 font-semibold"
            >
              Hire Me
            </MagneticButton>
          </div>

          <motion.button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            whileTap={{ scale: 0.9 }}
            className="rounded-xl border border-brand-border bg-brand-surface p-2.5 text-neutral-300 hover:text-white md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "x" : "menu"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="block"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="mx-auto mt-2 max-w-7xl origin-top rounded-2xl border border-brand-border bg-brand-surface/95 p-4 backdrop-blur-xl md:hidden"
            >
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
                className="space-y-1"
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link.id}
                    variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                        active === link.id
                          ? "bg-brand-orange/10 text-brand-orange"
                          : "text-neutral-200 hover:bg-brand-black",
                      )}
                    >
                      {link.label}
                      {active === link.id && <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-4 border-t border-brand-border pt-4">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block w-full rounded-full bg-brand-orange py-2.5 text-center text-sm font-semibold text-on-brand"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Scroll progress */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-brand-orange via-brand-orange-soft to-brand-orange"
        style={{ scaleX: progress }}
      />
    </>
  );
}
