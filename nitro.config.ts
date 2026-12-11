import { defineConfig } from "nitro";

/*
  The server build. Vercel (the default): its Node.js functions. For Hostinger, `NITRO_PRESET=static`
  (npm run build:hostinger): no server at all, every page pre-rendered to HTML (vite.config.ts) and
  served as files, with public/.htaccess for the rules a server would apply.
*/
export default defineConfig({
  preset: process.env.NITRO_PRESET || "vercel",
  vercel: {
    functions: {
      runtime: "nodejs22.x",
    },
  },
});
