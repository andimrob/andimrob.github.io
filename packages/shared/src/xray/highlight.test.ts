import { compact, highlight } from "./highlight";

const colorOf = (html: string, token: string) =>
  html.match(
    new RegExp(`<span style="color:(#[0-9a-f]+)">${token}</span>`),
  )?.[1];

describe("highlight", () => {
  it("escapes HTML so source code cannot inject markup", () => {
    const html = highlight("a < b && c > d");
    expect(html).toContain("&lt;");
    expect(html).toContain("&amp;&amp;");
    expect(html).not.toContain("<b");
  });

  it("colors keywords, strings and numbers differently", () => {
    const html = highlight('const name = "Rob"; return 42;');
    const keyword = colorOf(html, "const");
    const string = colorOf(html, "&quot;Rob&quot;") ?? colorOf(html, '"Rob"');
    const number = colorOf(html, "42");
    expect(new Set([keyword, string, number]).size).toBe(3);
  });

  it("does not color keywords inside a string", () => {
    const html = highlight('"return const"');
    expect(html.match(/<span/g)).toHaveLength(1);
  });

  it("returns an empty string for empty input", () => {
    expect(highlight("")).toBe("");
  });
});

describe("compact", () => {
  it("removes comments and squeezes whitespace", () => {
    expect(compact("a  /* block */\n\n  b // line\n c")).toBe("a b c");
  });

  it("keeps URLs inside strings", () => {
    expect(compact('fetch("https://robertblakey.com")')).toBe(
      'fetch("https://robertblakey.com")',
    );
  });
});
