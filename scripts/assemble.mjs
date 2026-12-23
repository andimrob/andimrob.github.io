import { cpSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export function assemble({ portfolio, blog, out }) {
  if (existsSync(join(portfolio, "blog"))) {
    throw new Error(
      `${portfolio} has its own blog folder, which would clash with the blog build`,
    );
  }
  rmSync(out, { recursive: true, force: true });
  cpSync(portfolio, out, { recursive: true });
  cpSync(blog, join(out, "blog"), { recursive: true });
}

const runAsScript = process.argv[1] === fileURLToPath(import.meta.url);

if (runAsScript) {
  const root = resolve(fileURLToPath(import.meta.url), "../..");
  const out = join(root, "public");
  assemble({
    portfolio: join(root, "packages/portfolio/dist"),
    blog: join(root, "packages/blog/dist"),
    out,
  });
  console.log(`Assembled the site in ${out}`);
}
