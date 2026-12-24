import { SITE } from "@robertblakey/shared";
import type { Post } from "./posts";

export type Page =
  { kind: "index" } | { kind: "post"; post: Post } | { kind: "missing" };

export function pageFor(pathname: string, posts: Post[]): Page {
  const withSlash = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (withSlash === SITE.blogPath) return { kind: "index" };
  const post = posts.find((candidate) => candidate.path === withSlash);
  return post ? { kind: "post", post } : { kind: "missing" };
}
