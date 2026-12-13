import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

/**
 * Share-link previews (og:image, twitter:image, og:url) need absolute URLs, so index.html
 * writes them as %SITE_URL%/... and this fills in the live address at build time:
 * VITE_SITE_URL if set, else the URL that Vercel, Netlify or Cloudflare Pages provide.
 */
function siteUrlInHtml() {
  let site = "";
  return {
    name: "site-url-in-html",
    configResolved(config) {
      const env = { ...loadEnv(config.mode, process.cwd(), ""), ...process.env };
      site = (
        env.VITE_SITE_URL ||
        (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
        env.URL || // Netlify
        env.CF_PAGES_URL ||
        ""
      ).replace(/\/+$/, "");
      if (!site && config.command === "build") {
        config.logger.warn(
          "\n[site-url] VITE_SITE_URL is not set: share previews use relative image URLs, which WhatsApp, LinkedIn and Facebook ignore. Set it to your live address, e.g. VITE_SITE_URL=https://example.com\n",
        );
      }
    },
    transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", site),
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlInHtml()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
