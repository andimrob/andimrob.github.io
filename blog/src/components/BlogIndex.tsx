import { SampleBadge } from "@robertblakey/shared";
import type { Post } from "../posts";
import { PostMeta } from "./PostMeta";
import { TopBar } from "./TopBar";

export function BlogIndex({ posts }: { posts: Post[] }) {
  return (
    <>
      <TopBar />
      <main className="post">
        <h1>Writing</h1>
        <ul className="mt-11">
          {posts.map((post) => (
            <li key={post.slug} className="lit">
              <a className="block pt-6 pb-7 font-normal" href={post.path}>
                <h2 className="text-[23px] leading-tight font-bold tracking-[-0.01em]">
                  <span className="mk">{post.title}</span>
                  {post.sample && <SampleBadge />}
                </h2>
                <p className="mt-2 text-soft">{post.summary}</p>
              </a>
              {!post.sample && (
                <div className="-mt-4 pb-7">
                  <PostMeta post={post} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
