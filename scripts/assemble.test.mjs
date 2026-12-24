import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  existsSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { assemble } from "./assemble.mjs";

function workspace() {
  const root = mkdtempSync(join(tmpdir(), "assemble-"));
  const portfolio = join(root, "portfolio");
  const blog = join(root, "blog");
  mkdirSync(join(portfolio, "assets"), { recursive: true });
  mkdirSync(join(blog, "first-post"), { recursive: true });
  writeFileSync(join(portfolio, "index.html"), "home");
  writeFileSync(join(portfolio, "assets", "app.js"), "js");
  writeFileSync(join(blog, "index.html"), "blog");
  writeFileSync(join(blog, "first-post", "index.html"), "post");
  return { root, portfolio, blog, out: join(root, "public") };
}

describe("assemble", () => {
  it("puts the portfolio at the site root", () => {
    const dirs = workspace();
    assemble(dirs);
    expect(readFileSync(join(dirs.out, "index.html"), "utf8")).toBe("home");
    expect(readFileSync(join(dirs.out, "assets", "app.js"), "utf8")).toBe("js");
  });

  it("puts the blog under /blog", () => {
    const dirs = workspace();
    assemble(dirs);
    expect(readFileSync(join(dirs.out, "blog", "index.html"), "utf8")).toBe(
      "blog",
    );
    expect(
      readFileSync(join(dirs.out, "blog", "first-post", "index.html"), "utf8"),
    ).toBe("post");
  });

  it("removes files left from an earlier build", () => {
    const dirs = workspace();
    mkdirSync(dirs.out);
    writeFileSync(join(dirs.out, "stale.html"), "old");
    assemble(dirs);
    expect(existsSync(join(dirs.out, "stale.html"))).toBe(false);
  });

  it("refuses to let the portfolio hide the blog", () => {
    const dirs = workspace();
    mkdirSync(join(dirs.portfolio, "blog"));
    expect(() => assemble(dirs)).toThrow(/blog/);
  });
});
