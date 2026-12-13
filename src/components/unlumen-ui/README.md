# Unlumen UI components

Ported from the Unlumen UI registry (`https://ui.unlumen.com/r/<name>.json`),
converted from TSX to JSX for this JavaScript project. Behaviour is unchanged;
TypeScript types were removed. Theme tokens (`bg-background`, `text-foreground`,
`border-border`, …) resolve to the brand palette defined in `src/index.css`.

| File | Unlumen component |
| --- | --- |
| magnetic-button.jsx | Magnetic Button (+ `brand`, `ghostLight`, `xl` additions, `href` support) |
| tilt.jsx | Tilt |
| clipped-circle.jsx | Clipped Circle (+ `blendMode` prop) |
| text-reveal.jsx | Text Reveal |
| shimmering-text.jsx | Shimmering Text |
| scramble-text.jsx | Scramble Text |
| count-up.jsx | Count Up |
| animate-count.jsx | Vercel Animate Count |
| glowing-badge.jsx | Glowing Badge (+ `brand` variant) |
| dock.jsx | Dock |
| motion-accordion.jsx | Motion FAQs Accordion |
| orbiting-skills.jsx | Orbiting Skills |
| progressive-blur.jsx | Progressive Blur |
| animated-list.jsx | Animated List |
| aurora-bars.jsx | Aurora Bars |

To pull a newer version of a free component with the shadcn CLI:

    npx shadcn@latest add @unlumen-ui/<name>

(the `@unlumen-ui` registry is configured in `components.json`).
