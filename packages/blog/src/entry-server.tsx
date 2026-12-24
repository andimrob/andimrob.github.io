import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { SITE } from "@robertblakey/shared";
import { App } from "./App";
import { headFor } from "./head";
import { POSTS } from "./posts";

export function paths() {
  return [SITE.blogPath, ...POSTS.map((post) => post.path)];
}

export function render(path: string) {
  return {
    path,
    html: renderToString(
      <StrictMode>
        <App pathname={path} />
      </StrictMode>,
    ),
    ...headFor(path),
  };
}
