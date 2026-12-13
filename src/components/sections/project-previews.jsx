import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

import { EASE_OUT } from "@/components/ui/motion-presets";

// Mini UI thumbnails from the reference design, animated when the card enters view.

const view = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.5 } };

function Frame({ children }) {
  return (
    <div className="relative h-48 overflow-hidden border-b border-brand-border bg-[#101014] p-4">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
      <div className="relative flex h-full w-full flex-col justify-between rounded-xl border border-brand-border/80 bg-brand-surface p-3 transition-transform duration-500 group-hover:scale-[1.03]">
        {children}
      </div>
    </div>
  );
}

function SaasPreview({ project }) {
  const bars = [
    { h: 40, c: "bg-neutral-800" },
    { h: 65, c: "bg-neutral-800" },
    { h: 50, c: "bg-neutral-800" },
    { h: 80, c: "bg-brand-orange/60" },
    { h: 100, c: "bg-brand-orange" },
    { h: 72, c: "bg-neutral-700" },
  ];
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-brand-orange" />
          <span className="text-[10px] font-semibold text-neutral-300">{project.title}</span>
        </div>
        <span className="rounded bg-brand-orange/20 px-2 py-0.5 text-[10px] font-semibold text-brand-orange">
          {project.stack[0]}
        </span>
      </div>
      <motion.div
        {...view}
        variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
        className="flex h-20 items-end gap-2 pt-2"
      >
        {bars.map((b, i) => (
          <motion.div
            key={i}
            variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.6, ease: EASE_OUT } } }}
            style={{ height: `${b.h}%`, originY: 1 }}
            className={`flex-1 rounded-t ${b.c}`}
          />
        ))}
      </motion.div>
      <div className="flex justify-between gap-3 text-[9px] text-neutral-500">
        <span className="truncate">{project.caseStudy.category}</span>
        <span className="shrink-0">{project.stack.length} technologies</span>
      </div>
    </Frame>
  );
}

function EcommercePreview({ project }) {
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-neutral-300">{project.title}</span>
        <motion.span
          whileInView={{ rotate: [0, -12, 12, 0] }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-orange text-white"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
        </motion.span>
      </div>
      <motion.div
        {...view}
        variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
        className="my-2 grid grid-cols-3 gap-2"
      >
        {[
          { w: "w-8", accent: false },
          { w: "w-10", accent: true },
          { w: "w-6", accent: false },
        ].map((p, i) => (
          <motion.div
            key={i}
            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
            className={`flex h-16 flex-col justify-end rounded-lg border bg-neutral-800/90 p-2 ${
              p.accent ? "border-brand-orange/50" : "border-neutral-700/60"
            }`}
          >
            <div className={`h-1.5 ${p.w} rounded ${p.accent ? "bg-brand-orange" : "bg-neutral-500"}`} />
          </motion.div>
        ))}
      </motion.div>
      <div className="flex items-center justify-between gap-3 text-[9px] text-neutral-400">
        <span className="truncate">{project.caseStudy.category}</span>
        <span className="shrink-0 font-semibold text-brand-orange">{project.stack[0]}</span>
      </div>
    </Frame>
  );
}

function AppsPreview({ project }) {
  return (
    <Frame>
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold text-neutral-300">{project.title}</span>
        <span className="flex items-center gap-1 text-[9px] font-medium text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> {project.website ? "Live" : "Delivered"}
        </span>
      </div>
      <motion.div
        {...view}
        variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
        className="my-1 space-y-2"
      >
        {project.stack.slice(0, 2).map((name, i) => ({ name, val: i === 0 ? "core" : "stack", accent: i === 0 }))
          .map((r) => (
          <motion.div
            key={r.name}
            variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
            className="flex items-center justify-between rounded-lg border border-brand-border bg-brand-black/80 px-2.5 py-1.5"
          >
            <span className="text-[10px] text-neutral-300">{r.name}</span>
            <span className={`font-mono text-[9px] ${r.accent ? "text-brand-orange" : "text-neutral-400"}`}>
              {r.val}
            </span>
          </motion.div>
        ))}
      </motion.div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
        <motion.div
          className="h-full rounded-full bg-brand-orange"
          initial={{ width: "0%" }}
          whileInView={{ width: "80%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.4 }}
        />
      </div>
    </Frame>
  );
}

export const projectPreviews = {
  saas: SaasPreview,
  ecommerce: EcommercePreview,
  apps: AppsPreview,
};
