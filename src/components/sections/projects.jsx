import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Layers } from "lucide-react";

import { additionalProjects, projects } from "@/data/portfolio";
import { Tilt } from "@/components/unlumen-ui/tilt";
import { ClippedCircle } from "@/components/unlumen-ui/clipped-circle";
import { MagneticButton } from "@/components/unlumen-ui/magnetic-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Modal } from "@/components/ui/modal";
import { Parallax } from "@/components/ui/parallax";
import { inView, scaleIn, stagger, fadeUp } from "@/components/ui/motion-presets";
import { FloatIn } from "@/components/ui/float-in";
import { projectPreviews } from "./project-previews";

const CARD_DEPTH = [30, 90, 30];
// entry direction per card, three to a row: rows alternate so the grid assembles from all sides
const CARD_FROM = ["topLeft", "top", "topRight", "bottomLeft", "bottom", "bottomRight", "left", "bottom", "right"];

function TechPill({ children }) {
  return (
    <span className="rounded-full border border-brand-border bg-brand-black px-3 py-1 text-xs font-medium text-neutral-300 transition-colors group-hover:border-neutral-700">
      {children}
    </span>
  );
}

function ProjectCard({ project, index, onOpen }) {
  const Preview = projectPreviews[project.preview];

  return (
    <div className="h-full">
      <Tilt
        rotationFactor={6}
        springOptions={{ stiffness: 200, damping: 20 }}
        // flat: the card's children have no depth, and preserve-3d makes every frame far costlier to composite
        style={{ transformStyle: "flat" }}
        className="theme-dark group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-surface transition-[border-color,box-shadow] duration-500 will-change-transform hover:border-brand-orange/60 hover:shadow-orange-lg"
      >
        <Preview project={project} />

        <div className="relative flex flex-1 flex-col p-6">
          <span className="absolute top-5 right-6 font-display text-5xl font-bold text-white/[0.04] transition-colors duration-500 group-hover:text-brand-orange/15">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">{project.blurb}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((t) => (
              <TechPill key={t}>{t}</TechPill>
            ))}
          </div>
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noreferrer"
              className="relative z-20 mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-neutral-400 transition-colors hover:text-brand-orange"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {project.website.replace(/^https?:\/\//, "")}
            </a>
          )}
          <motion.button
            type="button"
            onClick={() => onOpen(project)}
            whileTap={{ scale: 0.97 }}
            className="relative z-20 mt-6 flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand-orange py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-hover"
          >
            Case Study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.button>
        </div>

        {/* Unlumen Clipped Circle: cursor-tracking glow (soft gradient, no blend mode) */}
        <ClippedCircle
          circleClassName="bg-[radial-gradient(circle,rgba(255,90,0,0.22)_0%,rgba(255,90,0,0.08)_40%,transparent_70%)]"
          circleSize={460}
        />
      </Tilt>
    </div>
  );
}

function CaseStudy({ project, onClose }) {
  if (!project) return null;
  const cs = project.caseStudy;

  return (
    <motion.div initial="hidden" animate="show" variants={stagger(0.07, 0.1)}>
      <motion.span variants={fadeUp} className="text-xs font-bold tracking-widest text-brand-orange uppercase">
        {cs.category}
      </motion.span>
      <motion.h3 variants={fadeUp} id="case-study-title" className="mt-1 pr-12 font-display text-3xl font-bold text-white">
        {cs.title}
      </motion.h3>
      <motion.p variants={fadeUp} className="mt-3 leading-relaxed text-neutral-300">
        {cs.summary}
      </motion.p>

      {cs.metrics.length > 0 && (
        <motion.div
          variants={fadeUp}
          className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-brand-border bg-brand-black p-4"
        >
          {cs.metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 + i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-xl font-bold text-brand-orange sm:text-2xl">{m.value}</p>
              <p className="mt-0.5 text-[11px] text-neutral-400">{m.label}</p>
            </motion.div>
          ))}
        </motion.div>
      )}

      <motion.div variants={fadeUp} className="mt-6 space-y-3">
        <h4 className="font-display text-sm font-bold tracking-wider text-white uppercase">
          Engineering Highlights
        </h4>
        <ul className="space-y-2.5">
          {cs.highlights.map((h, i) => (
            <motion.li
              key={h}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 + i * 0.08 }}
              className="flex gap-3 text-sm text-neutral-400"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-orange" />
              {h}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
        {cs.tech.map((t) => (
          <TechPill key={t}>{t}</TechPill>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="mt-8 flex flex-wrap justify-end gap-3">
        {cs.website && (
          <a
            href={cs.website}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-brand-border px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:border-brand-orange/60 hover:text-white"
          >
            Visit live site
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-brand-border px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
        >
          Close
        </button>
        <MagneticButton
          href="#contact"
          onClick={onClose}
          variant="brand"
          strength={0.3}
          className="h-10 rounded-full px-6 font-semibold"
        >
          Build Something Similar
        </MagneticButton>
      </motion.div>
    </motion.div>
  );
}

function AdditionalProjects({ data }) {
  return (
    <motion.div
      {...inView(0.3)}
      variants={stagger(0.06)}
      className="theme-dark relative mt-12 overflow-hidden rounded-3xl border border-brand-border bg-brand-surface p-6 sm:p-8"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid opacity-50 mask-radial" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-brand-orange uppercase"
          >
            <Layers className="h-4 w-4" />
            Also contributed to
          </motion.span>
          <motion.p variants={fadeUp} className="mt-3 text-sm leading-relaxed text-neutral-400">
            {data.summary}
          </motion.p>
          {data.stack && (
            <motion.div variants={fadeUp} className="mt-4 flex flex-wrap gap-2">
              {data.stack.map((t) => (
                <TechPill key={t}>{t}</TechPill>
              ))}
            </motion.div>
          )}
        </div>
        <ul className="flex flex-wrap gap-3 lg:max-w-md lg:justify-end">
          {data.names.map((name) => (
            <motion.li
              key={name}
              variants={scaleIn}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-brand-border bg-brand-black px-4 py-2.5 font-display text-sm font-bold text-white transition-colors hover:border-brand-orange/60"
            >
              {name}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [active, setActive] = useState(null);
  const close = () => setActive(null);

  return (
    <section id="projects" className="theme-cream relative isolate overflow-hidden bg-background py-24 lg:py-32">
      {/* depth layers drifting at their own speeds */}
      <Parallax distance={160} aria-hidden className="pointer-events-none absolute top-10 -left-32 -z-10">
        <div className="h-96 w-96 rounded-full bg-brand-orange/15 blur-3xl" />
      </Parallax>
      <Parallax distance={-140} aria-hidden className="pointer-events-none absolute -right-24 bottom-0 -z-10">
        <div className="h-[28rem] w-[28rem] rounded-full bg-brand-orange/10 blur-3xl" />
      </Parallax>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Featured"
          accent="Work"
          description="Insurance, fintech, SaaS and startup-support platforms I have designed, built and shipped."
        />

        {/* flex-wrap (not grid) so a part-filled last row sits centred */}
        <div className="flex flex-wrap justify-center gap-8">
          {projects.map((p, i) => (
            // middle column floats at a different depth than the outer two (desktop only)
            <Parallax
              key={p.key}
              distance={CARD_DEPTH[i % 3]}
              desktopOnly
              className="w-full md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
            >
              <FloatIn from={CARD_FROM[i % CARD_FROM.length]} delay={(i % 3) * 0.12}>
                <ProjectCard project={p} index={i} onOpen={setActive} />
              </FloatIn>
            </Parallax>
          ))}
        </div>

        {additionalProjects?.names?.length > 0 && <AdditionalProjects data={additionalProjects} />}
      </div>

      <Modal open={!!active} onClose={close} className="max-w-2xl" labelledBy="case-study-title">
        <CaseStudy project={active} onClose={close} />
      </Modal>
    </section>
  );
}
