import { SampleBadge } from "@robertblakey/shared";
import { formatDate } from "../dates";
import type { Post } from "../posts";

export function PostMeta({ post }: { post: Post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 text-[15.5px] text-soft">
      {post.sample && <SampleBadge label="Sample post" className="" />}
      {post.date && <time dateTime={post.date}>{formatDate(post.date)}</time>}
      {post.date && <span aria-hidden="true">·</span>}
      <span>{post.minutes} minute read</span>
    </p>
  );
}
