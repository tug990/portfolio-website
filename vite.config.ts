import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

/*
  A static build (Hostinger, `npm run build:hostinger`): every page rendered to HTML at build time,
  found by following the site's own links from the home page (each film's page) and listed here
  (each perspective's); then scripts/hostinger/finish.mjs adds the page for addresses that don't
  exist (404.html) and the rules a server would apply (.htaccess).
*/
const STATIC = process.env.STATIC_SITE === "1";

export default defineConfig({
  plugins: [
    tanstackStart(
      STATIC
        ? {
            prerender: {
              enabled: true,
              crawlLinks: true,
              autoSubfolderIndex: true,
              failOnError: false,
              // a filtered view (/projects?client=…) is the Work page's own file, filtered in the browser:
              // left out, or each would be written over it
              filter: (page: { path: string }) => !page.path.includes("?"),
            },
            pages: [
              { path: "/" },
              { path: "/projects" },
              { path: "/about" },
              { path: "/gallery" },
              { path: "/contact" },
              // each perspective's page (the About page reaches them by buttons, not links)
              ...["ngo", "corporate", "government", "real-estate", "education", "healthcare"].map(
                (id) => ({ path: `/about/${id}` }),
              ),
            ],
          }
        : undefined,
    ),
    nitro(),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});
