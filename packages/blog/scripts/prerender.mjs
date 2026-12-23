import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SITE_URL = "https://robertblakey.com";
const BLOG_PATH = "/blog/";

const escapeHtml = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export function fillTemplate(template, page) {
  return template
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(
      /<meta name="description" content=".*?" \/>/,
      `<meta name="description" content="${escapeHtml(page.description)}" />\n    <link rel="canonical" href="${SITE_URL}${page.path}" />`,
    )
    .replace('<div id="root"></div>', `<div id="root">${page.html}</div>`);
}

export function outputFileFor(path) {
  return join(path.slice(BLOG_PATH.length), "index.html");
}

const runAsScript = process.argv[1] === fileURLToPath(import.meta.url);

if (runAsScript) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const dist = join(root, "dist");
  const serverBuild = join(root, "dist-server");
  const template = readFileSync(join(dist, "index.html"), "utf8");
  const { paths, render } = await import(
    pathToFileURL(join(serverBuild, "entry-server.js")).href
  );

  for (const path of paths()) {
    const file = join(dist, outputFileFor(path));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, fillTemplate(template, render(path)));
    console.log(`Prerendered ${path}`);
  }
  rmSync(serverBuild, { recursive: true, force: true });
}
