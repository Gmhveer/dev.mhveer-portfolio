import { MotionConfig } from "motion/react";

import { ToastProvider } from "@/components/ui/toast";
import { ProgressiveBlur } from "@/components/unlumen-ui/progressive-blur";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { About } from "@/components/sections/about";
import { Projects } from "@/components/sections/projects";
import { TechStack } from "@/components/sections/tech-stack";
import { Services } from "@/components/sections/services";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export default function App() {
  return (
    // reducedMotion="user" turns transform/layout animations off for visitors who ask for less motion
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <a
          href="#projects"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-brand-orange focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <Navbar />

        <main>
          <Hero />
          <TechMarquee />
          <About />
          <Projects />
          <TechStack />
          <Services />
          <Faq />
          <Contact />
        </main>

        <Footer />

        {/* Unlumen Progressive Blur pinned to the bottom edge of the viewport */}
        <ProgressiveBlur side="bottom" size={56} strength={3} tint={false} className="fixed z-40" />
      </ToastProvider>
    </MotionConfig>
  );
}
