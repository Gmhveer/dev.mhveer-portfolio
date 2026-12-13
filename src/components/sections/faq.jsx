import { motion } from "motion/react";
import { MessageSquare } from "lucide-react";

import { brand, faqs } from "@/data/portfolio";
import { MotionAccordion } from "@/components/unlumen-ui/motion-accordion";
import { MagneticButton } from "@/components/unlumen-ui/magnetic-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Parallax } from "@/components/ui/parallax";
import { fadeUp, inView } from "@/components/ui/motion-presets";

export function Faq() {
  return (
    // overflow-x-clip (not hidden) so the left column can actually stick on desktop
    <section id="faq" className="relative isolate overflow-x-clip border-t border-brand-border/70 py-24 lg:py-32">
      {/* depth layers */}
      <Parallax distance={60} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60 mask-radial" />
      </Parallax>
      <Parallax distance={-150} aria-hidden className="pointer-events-none absolute top-1/3 -right-40 -z-10">
        <div className="h-96 w-96 rounded-full bg-brand-orange/[0.08] blur-3xl" />
      </Parallax>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            {/* no drift here: this column is pinned while the answers scroll past */}
            <SectionHeading
              align="split"
              parallax={0}
              className="mb-8 md:flex-col md:items-start"
              eyebrow="Good to know"
              title="Frequently"
              accent="Asked"
              description="Straight answers on process, pricing and what working together looks like."
            />

            <motion.div
              {...inView(0.5)}
              variants={fadeUp}
              className="relative overflow-hidden rounded-3xl border border-brand-border bg-brand-surface p-6"
            >
              <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-brand-orange/20 blur-2xl" />
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange">
                <MessageSquare className="h-5 w-5" />
              </div>
              <p className="mt-4 font-display text-lg font-bold text-white">Still have a question?</p>
              <p className="mt-1 text-sm text-neutral-400">
                Send a quick note — I reply within one business day.
              </p>
              <MagneticButton
                href="#contact"
                variant="brand"
                strength={0.3}
                className="mt-5 h-11 rounded-full px-6 font-semibold"
              >
                Ask me directly
              </MagneticButton>
              <p className="mt-3 text-xs text-neutral-500">or email {brand.email}</p>
            </motion.div>
          </div>
        </div>

        <Parallax distance={40} desktopOnly className="lg:col-span-7">
          <motion.div {...inView(0.2)} variants={fadeUp}>
            <MotionAccordion
              items={faqs}
              defaultOpen={0}
              className="-m-3"
              itemClassName="border border-brand-border data-[open=true]:border-brand-orange/50 transition-colors"
            />
          </motion.div>
        </Parallax>
      </div>
    </section>
  );
}
