import { CursorGlow, XRayProvider } from "@robertblakey/shared";
import { BlogIndex } from "./components/BlogIndex";
import { NotFound } from "./components/NotFound";
import { PostPage } from "./components/PostPage";
import { POSTS } from "./posts";
import { pageFor } from "./routes";

export function App({ pathname }: { pathname: string }) {
  const page = pageFor(pathname, POSTS);

  return (
    <XRayProvider>
      <CursorGlow dim />
      <div className="relative z-10">
        {page.kind === "index" && <BlogIndex posts={POSTS} />}
        {page.kind === "post" && <PostPage post={page.post} />}
        {page.kind === "missing" && <NotFound />}
      </div>
    </XRayProvider>
  );
}
