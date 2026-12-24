import { SITE } from "@robertblakey/shared";
import { POSTS } from "./posts";
import { pageFor } from "./routes";

export function headFor(pathname: string) {
  const page = pageFor(pathname, POSTS);
  if (page.kind === "post") {
    return {
      title: `${page.post.title} · ${SITE.name}`,
      description: page.post.summary,
    };
  }
  return {
    title: `Writing · ${SITE.name}`,
    description: `Writing by ${SITE.name}.`,
  };
}
