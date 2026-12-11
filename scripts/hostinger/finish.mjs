// The last step of `npm run build:hostinger`, after every page is pre-rendered into .output/public:
// the page for addresses that don't exist (404.html: the built server's own Not Found page, fetched
// from it), and the rules a server would apply (.htaccess, from this folder). .output/public is then
// the whole site, to put in Hostinger's public_html.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const out = path.join(root, ".output/public");
const port = 3917;

const server = spawn(process.execPath, [path.join(root, ".output/server/index.mjs")], {
  env: { ...process.env, PORT: String(port), NITRO_PORT: String(port), HOST: "127.0.0.1" },
  stdio: "ignore",
});
try {
  let html;
  for (let i = 0; i < 60 && !html; i++) {
    await new Promise((r) => setTimeout(r, 250));
    try {
      const res = await fetch(`http://127.0.0.1:${port}/this-page-does-not-exist`);
      if (res.status === 404) html = await res.text();
    } catch {}
  }
  if (!html) throw new Error("the built server didn't answer with its Not Found page");
  fs.writeFileSync(path.join(out, "404.html"), html);
  fs.copyFileSync(path.join(import.meta.dirname, ".htaccess"), path.join(out, ".htaccess"));
  const pages = [];
  const walk = (d) =>
    fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name.endsWith(".html")) pages.push(path.relative(out, f));
    });
  walk(out);
  console.log(`hostinger: ${pages.length} pages, with 404.html and .htaccess, in .output/public`);
} finally {
  server.kill();
}
