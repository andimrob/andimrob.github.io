import { SITE, XRayButton } from "@robertblakey/shared";
import type { Post } from "../posts";
import { PostMeta } from "./PostMeta";
import { TopBar } from "./TopBar";

export function PostPage({ post }: { post: Post }) {
  return (
    <>
      <TopBar />
      <main>
        <article className="post">
          <h1>{post.title}</h1>
          <p className="post-dek">{post.summary}</p>
          <div className="mt-4.5 mb-11">
            <PostMeta post={post} />
          </div>
          <div
            className="post-body"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </article>
      </main>
      <footer className="mx-auto max-w-175 px-5 pb-18">
        <div className="lit flex flex-wrap justify-between gap-x-6 pt-6">
          <a
            className="inline-flex min-h-11 items-center font-semibold"
            href={SITE.blogPath}
          >
            <span className="mk">More writing</span>
          </a>
          <XRayButton />
        </div>
      </footer>
    </>
  );
}
