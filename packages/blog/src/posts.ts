import { Marked } from "marked";
import { highlight, SITE } from "@robertblakey/shared";
import { parseFrontmatter } from "./frontmatter";

const WORDS_PER_MINUTE = 220;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const markdown = new Marked({
  renderer: {
    code: ({ text }) =>
      `<pre tabindex="0"><code>${highlight(text)}</code></pre>\n`,
  },
});

export interface Post {
  slug: string;
  path: string;
  title: string;
  summary: string;
  date?: string;
  sample: boolean;
  html: string;
  minutes: number;
}

export function readingMinutes(html: string) {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export function parsePost(file: string, source: string): Post {
  const slug = file.replace(/^.*\//, "").replace(/\.md$/, "");
  const { fields, body } = parseFrontmatter(source);
  const { title, summary, date, sample } = fields;

  for (const [name, value] of Object.entries({ title, summary })) {
    if (typeof value !== "string" || !value) {
      throw new Error(`${file} needs a ${name} in its frontmatter`);
    }
  }
  if (
    date !== undefined &&
    (typeof date !== "string" || !ISO_DATE.test(date))
  ) {
    throw new Error(`${file} has a date that is not YYYY-MM-DD`);
  }

  const html = markdown.parse(body, { async: false });
  return {
    slug,
    path: `${SITE.blogPath}${slug}/`,
    title: title as string,
    summary: summary as string,
    date,
    sample: sample === true,
    html,
    minutes: readingMinutes(html),
  };
}

export function sortPosts(posts: Post[]) {
  return [...posts].sort((a, b) => {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    if (a.date) return -1;
    if (b.date) return 1;
    return a.slug.localeCompare(b.slug);
  });
}

const sources = import.meta.glob<string>("../posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const POSTS = sortPosts(
  Object.entries(sources).map(([file, source]) => parsePost(file, source)),
);
