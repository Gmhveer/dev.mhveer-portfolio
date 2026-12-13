// CV content lives in resume.json. This file maps it into the shapes each section renders,
// so updating the CV means editing only the JSON. Site copy that isn't in the CV (services,
// FAQ, contact form options) stays further down.
import resume from "./resume.json";

const { basics } = resume;

/* ---------- date helpers ---------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2019-07" → { y: 2019, m: 7 }; null → this month */
function parseMonth(ym) {
  if (!ym) {
    const now = new Date();
    return { y: now.getFullYear(), m: now.getMonth() + 1 };
  }
  const [y, m] = ym.split("-").map(Number);
  return { y, m };
}

/** "2019-07" → "Jul 2019" */
export function formatMonth(ym) {
  const { y, m } = parseMonth(ym);
  return `${MONTHS[m - 1]} ${y}`;
}

/** Inclusive length of a date range, e.g. "5 yrs 3 mos" (an open end counts up to today). */
export function formatDuration(start, end) {
  const a = parseMonth(start);
  const b = parseMonth(end);
  const total = (b.y - a.y) * 12 + (b.m - a.m) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const part = (n, unit) => (n ? `${n} ${unit}${n > 1 ? "s" : ""}` : "");
  return [part(years, "yr"), part(months, "mo")].filter(Boolean).join(" ") || "1 mo";
}

/* ---------- identity ---------- */

export const brand = {
  name: "DEV.MHVEER",
  mark: "[ ]",
  email: basics.email,
};

export const profile = {
  firstName: basics.firstName,
  lastName: basics.lastName,
  role: basics.role,
  tagline: basics.tagline,
  intro: basics.intro,
  location: `${basics.location} · ${basics.country}`,
  photo: "/images/mahavir-kumar.png",
  // public/resume/ — replace the file there to update the downloadable CV
  resume: `${import.meta.env.BASE_URL}resume/Mahavir-Kumar-Resume.docx`,
  photoWidth: 900,
  photoHeight: 1200,
};

export const socials = basics.profiles.map((p) => ({ key: p.network, label: p.label, href: p.url }));

/* ---------- projects ---------- */

export const projects = resume.projects.map((p) => ({
  key: p.key,
  title: p.title,
  blurb: p.summary,
  stack: p.stack,
  preview: p.preview,
  website: p.website,
  caseStudy: {
    category: p.category,
    title: p.title,
    summary: p.summary,
    highlights: p.highlights,
    tech: p.stack,
    metrics: p.metrics ?? [],
    website: p.website,
  },
}));

export const additionalProjects = resume.additionalProjects;

/* ---------- hero ---------- */

export const heroStats = [
  { value: basics.yearsExperience, suffix: "+", label: "Years Exp." },
  { value: resume.projects.length + resume.additionalProjects.names.length, suffix: "+", label: "Projects" },
  { value: basics.domains.length, suffix: "", label: "Industries", accent: true },
];

/* ---------- skills ---------- */

export const techStack = resume.skills.map((s) => ({
  key: s.key,
  name: s.group,
  icon: s.icon,
  color: s.color,
  primary: !!s.primary,
  items: s.items,
}));

// every skill once, for the scrolling strip under the hero
export const marqueeTech = [...new Set(resume.skills.flatMap((s) => s.items))];

/* ---------- bio & career journey ---------- */

export const about = {
  bio: basics.bio,
  facts: [
    { label: "Based in", value: basics.location },
    { label: "Experience", value: `${basics.yearsExperience}+ years` },
    { label: "Focus", value: basics.focus },
    { label: "Languages", value: basics.languages.join(" · ") },
  ],
};

// type: "work" | "education" | "launch" picks the timeline icon; current marks the ongoing role
export const journey = [
  ...resume.experience.map((e) => ({
    type: e.end ? "work" : "launch",
    period: `${formatMonth(e.start)} — ${e.end ? formatMonth(e.end) : "Present"}`,
    startYear: parseMonth(e.start).y,
    role: e.role,
    org: e.company,
    mode: formatDuration(e.start, e.end),
    highlights: e.highlights,
    tags: e.tags,
    current: !e.end,
  })),
  ...resume.education.map((ed) => ({
    type: "education",
    period: `${parseMonth(ed.start).y} — ${parseMonth(ed.end).y}`,
    startYear: parseMonth(ed.start).y,
    role: ed.degree,
    org: ed.institution,
    mode: ed.location,
  })),
];

/* ---------- navigation ---------- */

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "services", label: "Services" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

/* ---------- site copy (not from the CV) ---------- */

export const services = [
  {
    icon: "code",
    title: "Custom Web Apps",
    body: "End-to-end development of fast, responsive SaaS platforms, client portals, and interactive web applications tailored to your exact business workflows.",
    points: ["SaaS & portals", "Realtime UX", "Auth & billing"],
  },
  {
    icon: "database",
    title: "Database & API Design",
    body: "Clean REST & GraphQL architectures, optimized PostgreSQL schemas, secure authentication, and seamless third-party payment or CRM integrations.",
    points: ["REST & GraphQL", "Query tuning", "Integrations"],
  },
  {
    icon: "cloud",
    title: "Scale & Cloud Operations",
    body: "Automated CI/CD pipelines, Docker containerization, and AWS cloud infrastructure engineered for zero-downtime deployments and effortless scaling.",
    points: ["CI/CD", "Containers", "Observability"],
  },
  {
    icon: "pen",
    title: "UI/UX Engineering",
    body: "Translating Figma designs into high-converting, accessible interfaces with fluid micro-interactions and mobile-first responsiveness.",
    points: ["Design systems", "Motion", "Accessibility"],
  },
];

export const process = [
  { step: "01", title: "Discover", body: "A 30-minute call to map goals, constraints and success metrics." },
  { step: "02", title: "Architect", body: "Data model, API contracts and a clickable UI prototype." },
  { step: "03", title: "Build", body: "Weekly demos on a live staging link — no black boxes." },
  { step: "04", title: "Launch & Scale", body: "CI/CD, monitoring and a hand-off your team can own." },
];

export const faqs = [
  {
    question: "What does a typical engagement look like?",
    answer:
      "Most projects start with a one-week discovery and architecture sprint, followed by two-week build cycles. You get a live staging link from week one and a demo at the end of every cycle.",
  },
  {
    question: "Do you work with existing codebases?",
    answer:
      "Yes. I regularly join teams to untangle legacy APIs, migrate databases, speed up slow front-ends, or add CI/CD and observability to systems that already run in production.",
  },
  {
    question: "Which time zones do you cover?",
    answer:
      "I work remotely with clients across Europe, the Middle East and North America, and keep at least four hours of overlap with your core team for calls and pairing.",
  },
  {
    question: "How is pricing structured?",
    answer:
      "Fixed-scope projects are quoted per milestone. Ongoing work is billed as a monthly retainer. Share your goals in the contact form and I'll send a tailored estimate.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every project ships with documentation, monitoring dashboards and a hand-off session. Optional support plans cover bug fixes, upgrades and new features.",
  },
];

export const timeSlots = ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "04:00 PM"];
