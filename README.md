# dev.mhveer — React + Motion + Unlumen UI

A full-stack developer portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **Motion** (`motion/react`) and components from **[Unlumen UI](https://ui.unlumen.com/components)**.
Colours, type and layout follow `full_stack_developer_portfolio.html`, the design reference kept at the project root.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Colour reference (from `full_stack_developer_portfolio.html`)

| Token | Hex | Tailwind class |
| --- | --- | --- |
| Orange (primary) | `#FF5A00` | `brand-orange` |
| Orange hover | `#E65100` | `brand-orange-hover` |
| Black (page) | `#0B0B0D` | `brand-black` |
| Surface (cards) | `#151518` | `brand-surface` |
| Border | `#242429` | `brand-border` |
| Light gray (Services) | `#F3F4F6` | `brand-light-gray` |

Fonts: **Space Grotesk** (display) + **Inter** (body) + **JetBrains Mono** (code).
All tokens are in [src/index.css](src/index.css). The shadcn-style tokens the Unlumen components use (`background`, `foreground`, `surface`, `border`, `primary` …) map onto the same palette.

## Structure

```
src/
  data/portfolio.js          ← all copy: projects, skills, services, FAQ, socials
  components/
    sections/                ← Navbar, Hero, TechMarquee, Projects, TechStack, Services, Faq, Contact, Footer, LoginModal
    unlumen-ui/              ← Unlumen UI components (ported to JSX; see README inside)
    ui/                      ← SectionHeading, SpotlightCard, Modal, Toast, icons, motion presets
  hooks/use-active-section.js
```

## Motion by section

- **Navbar**: a glass bar that appears on scroll, hides while scrolling down and returns on scroll up. A spring "pill" (`layoutId`) follows the active or hovered link. A scroll progress bar runs along the top, and the mobile menu has staggered links.
- **Hero**: masked line reveals, a Scramble Text "FULL-STACK", a Shimmering Text tagline and Magnetic Buttons. Stats use Count Up. The background glow follows the cursor, and the hero has scroll parallax. The illustration uses Tilt, with flowing data lines, floating nodes and typed code.
- **Tech marquee**: two infinite rows that move in opposite directions and pause on hover.
- **Projects**: Tilt cards with the Clipped Circle cursor reveal. Mini UI previews animate into view, and the case-study modal opens with a spring.
- **Tech stack**: Orbiting Skills around a glowing core, a deploy terminal that types itself out, Spotlight skill cards, and animated progress bars with Count Up.
- **Services**: Spotlight cards with icon, arrow and underline micro-interactions, plus a process timeline whose line fills as you scroll.
- **FAQ**: Motion FAQs Accordion.
- **Contact**: the calendar slides between months in the direction you move. The selected day and time use a shared-layout highlight, and the day number uses Animate Count. The form includes a sending state, and confirmations appear as Animated List toasts.
- **Footer**: Aurora Bars in brand orange, and a magnifying Dock for socials, email and back-to-top.
- **Global**: a Progressive Blur on the bottom edge of the viewport. `MotionConfig reducedMotion="user"` respects visitors' reduced-motion settings.

## Before going live

- Replace the placeholder copy, stats and social URLs in `src/data/portfolio.js`, and the email in `brand.email`.
- The contact form and client login are **demo only**: they show a toast but send nothing. Connect `handleSubmit` in [src/components/sections/contact.jsx](src/components/sections/contact.jsx) to your API or a form service.
