import { parsePost, readingMinutes, sortPosts } from "./posts";

const source = (fields: string, body = "Some words here.") =>
  `---\n${fields}\n---\n\n${body}`;

describe("parsePost", () => {
  it("takes the slug from the file name", () => {
    const post = parsePost(
      "../posts/how-the-lens-works.md",
      source("title: How the lens works\nsummary: It clips."),
    );
    expect(post.slug).toBe("how-the-lens-works");
    expect(post.path).toBe("/blog/how-the-lens-works/");
  });

  it("renders the Markdown body to HTML", () => {
    const post = parsePost(
      "../posts/a.md",
      source("title: A\nsummary: B", "## Heading\n\nA `code` word."),
    );
    expect(post.html).toContain("<h2>Heading</h2>");
    expect(post.html).toContain("<code>code</code>");
  });

  it("marks sample posts", () => {
    const post = parsePost(
      "../posts/a.md",
      source("title: A\nsummary: B\nsample: true"),
    );
    expect(post.sample).toBe(true);
  });

  it("refuses a post without a title or summary", () => {
    expect(() => parsePost("../posts/a.md", source("title: A"))).toThrow(
      /a\.md.*summary/,
    );
  });

  it("refuses a date that is not YYYY-MM-DD", () => {
    expect(() =>
      parsePost("../posts/a.md", source("title: A\nsummary: B\ndate: May 4")),
    ).toThrow(/date/);
  });
});

describe("code blocks", () => {
  it("colors code with the X-ray palette", () => {
    const post = parsePost(
      "../posts/a.md",
      source("title: A\nsummary: B", "```js\nconst a = 1;\n```"),
    );
    expect(post.html).toMatch(
      /<pre tabindex="0"><code><span style="color:#[0-9a-f]+">const<\/span>/,
    );
  });

  it("escapes HTML inside code", () => {
    const post = parsePost(
      "../posts/a.md",
      source("title: A\nsummary: B", "```\n<script>\n```"),
    );
    expect(post.html).toContain("&lt;script&gt;");
  });
});

describe("readingMinutes", () => {
  it("counts about 220 words a minute", () => {
    expect(readingMinutes(Array(660).fill("word").join(" "))).toBe(3);
  });

  it("never says zero minutes", () => {
    expect(readingMinutes("Short.")).toBe(1);
  });

  it("ignores HTML tags", () => {
    expect(readingMinutes(`<p>${"word ".repeat(220)}</p>`)).toBe(1);
  });
});

describe("sortPosts", () => {
  const post = (slug: string, date?: string) =>
    parsePost(
      `../posts/${slug}.md`,
      source(`title: ${slug}\nsummary: s${date ? `\ndate: ${date}` : ""}`),
    );

  it("puts the newest post first and undated posts last", () => {
    const sorted = sortPosts([
      post("old", "2024-01-02"),
      post("undated"),
      post("new", "2026-05-06"),
    ]);
    expect(sorted.map((p) => p.slug)).toEqual(["new", "old", "undated"]);
  });
});
