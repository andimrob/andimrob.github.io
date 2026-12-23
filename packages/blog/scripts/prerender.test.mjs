import { describe, expect, it } from "vitest";
import { fillTemplate, outputFileFor } from "./prerender.mjs";

const template = `<html><head><title>Writing · Robert Blakey</title><meta name="description" content="Writing by Robert Blakey." /></head><body><div id="root"></div></body></html>`;

describe("fillTemplate", () => {
  const page = {
    html: "<article>Hi</article>",
    title: 'A "quoted" post · Robert Blakey',
    description: "It & that",
    path: "/blog/a-post/",
  };

  it("puts the rendered page in the root element", () => {
    expect(fillTemplate(template, page)).toContain(
      '<div id="root"><article>Hi</article></div>',
    );
  });

  it("sets the title and description, escaped", () => {
    const html = fillTemplate(template, page);
    expect(html).toContain(
      "<title>A &quot;quoted&quot; post · Robert Blakey</title>",
    );
    expect(html).toContain(
      '<meta name="description" content="It &amp; that" />',
    );
  });

  it("adds the canonical address", () => {
    expect(fillTemplate(template, page)).toContain(
      '<link rel="canonical" href="https://robertblakey.com/blog/a-post/" />',
    );
  });
});

describe("outputFileFor", () => {
  it("writes the index to the root of the blog build", () => {
    expect(outputFileFor("/blog/")).toBe("index.html");
  });

  it("writes each post to its own folder", () => {
    expect(outputFileFor("/blog/a-post/")).toBe("a-post/index.html");
  });
});
