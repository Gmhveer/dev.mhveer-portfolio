// Brand + tech glyphs (lucide-react 1.x no longer ships brand icons).

export function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function XIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

export function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M9.1 23.69v-7.98H6.63v-3.67H9.1v-1.58c0-4.09 1.85-5.98 5.86-5.98.4 0 .96.04 1.47.1.39.05.77.11 1.14.2v3.32a8.6 8.6 0 0 0-1.39-.04c-.7 0-1.26.1-1.67.31-.29.14-.52.36-.68.62-.26.42-.38 1-.38 1.75v1.3h3.92l-.67 3.67h-3.25v8.24C19.4 23.24 24 18.18 24 12.04c0-6.63-5.37-12-12-12S0 5.41 0 12.04c0 5.63 3.87 10.35 9.1 11.65Z" />
    </svg>
  );
}

export function RedditIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <defs>
        {/* eyes and smile are cut out of the head so the icon stays one colour */}
        <mask id="reddit-face">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="8.6" cy="13.4" r="1.5" fill="#000" />
          <circle cx="15.4" cy="13.4" r="1.5" fill="#000" />
          <path d="M8.6 16.6c2 1.4 4.8 1.4 6.8 0" fill="none" stroke="#000" strokeWidth="1.3" strokeLinecap="round" />
        </mask>
      </defs>
      <g mask="url(#reddit-face)">
        <ellipse cx="12" cy="14.6" rx="8.4" ry="6" />
        <circle cx="4.6" cy="11.2" r="2.1" />
        <circle cx="19.4" cy="11.2" r="2.1" />
      </g>
      <path d="M12 8.7 13.4 3l4 1" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18.6" cy="4.3" r="1.7" />
    </svg>
  );
}

export function WhatsappIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.41 9.41 0 0 1 2.77 6.7c0 5.22-4.25 9.47-9.47 9.47Zm8.06-17.53A11.32 11.32 0 0 0 12.05.63C5.77.63.66 5.74.66 12.02c0 2.01.52 3.97 1.52 5.69L.57 23.6l6.04-1.58a11.37 11.37 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.05Z" />
    </svg>
  );
}

export const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  twitter: XIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  reddit: RedditIcon,
  whatsapp: WhatsappIcon,
};

/* Tech glyphs from the reference design (stroke icons, 24×24). */
export function TechIcon({ name, className = "h-7 w-7" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "react":
      return (
        <svg {...common} strokeWidth={1.7}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "node":
      return (
        <svg {...common}>
          <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case "python":
      return (
        <svg {...common}>
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.5V9h4.5v1H6c-2 0-3 1.5-3 4s1 4 3 4h2v-2.5c0-2 1.5-3.5 3.5-3.5h5c1.5 0 2.5-1 2.5-2.5v-3C19 4.2 16 3 12 3z" />
          <circle cx="9.5" cy="6" r="0.8" fill="currentColor" />
        </svg>
      );
    case "aws":
      return (
        <svg {...common}>
          <path d="M6.5 17.5h11a4 4 0 00.8-7.92A5.5 5.5 0 007.5 8.5a4.5 4.5 0 00-1 9z" />
        </svg>
      );
    case "docker":
      return (
        <svg {...common}>
          <rect x="4" y="10" width="3.5" height="3" rx="0.5" />
          <rect x="8.5" y="10" width="3.5" height="3" rx="0.5" />
          <rect x="13" y="10" width="3.5" height="3" rx="0.5" />
          <rect x="8.5" y="6" width="3.5" height="3" rx="0.5" />
          <path d="M3 14.5h16.5c-.8 3-3.5 5-7.5 5-4.5 0-8-2-9-5z" />
        </svg>
      );
    case "angular":
      return (
        <svg {...common}>
          <path d="M12 2.5l8.5 3-1.3 11.2L12 21.5l-7.2-4.8L3.5 5.5 12 2.5z" />
          <path d="M9 15.5l3-8 3 8M10.1 12.8h3.8" />
        </svg>
      );
    case "typescript":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7 11h5M9.5 11v7" />
          <path d="M18 11.6c-.4-.6-1.1-1-1.9-1-1 0-1.8.6-1.8 1.4 0 2 3.8 1.2 3.8 3.4 0 .9-.8 1.6-2 1.6-.9 0-1.6-.4-2-1" />
        </svg>
      );
    case "mongodb":
      return (
        <svg {...common}>
          <path d="M12 2c3 3.5 4.5 6.8 4.5 10 0 4-2.5 6.6-4.5 7.6-2-1-4.5-3.6-4.5-7.6C7.5 8.8 9 5.5 12 2z" />
          <path d="M12 6.5V22" />
        </svg>
      );
    case "architecture":
      return (
        <svg {...common}>
          <path d="M12 2.5l9 4.5-9 4.5L3 7l9-4.5z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5L12 21l9-4.5" />
        </svg>
      );
    case "blockchain":
      return (
        <svg {...common}>
          <rect x="2.5" y="8.5" width="7" height="7" rx="1.5" />
          <rect x="14.5" y="8.5" width="7" height="7" rx="1.5" />
          <path d="M9.5 12h5M6 8.5V5h12v3.5M6 15.5V19h12v-3.5" />
        </svg>
      );
    case "database":
    case "postgres":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    default:
      return null;
  }
}
