import { POSTS } from "@robertblakey/blog/posts";
import { SampleBadge, SITE } from "@robertblakey/shared";
import { Section } from "./Section";

const RECENT_COUNT = 3;

export function Writing() {
  return (
    <Section id="writing" title="Writing">
      <ul>
        {POSTS.slice(0, RECENT_COUNT).map((post) => (
          <li key={post.slug} className="lit">
            <a className="block pt-6 pb-7 font-normal" href={post.path}>
              <h3 className="text-[23px] leading-tight font-bold tracking-[-0.01em]">
                <span className="mk">{post.title}</span>
                {post.sample && <SampleBadge />}
              </h3>
              <p className="mt-2 text-soft">{post.summary}</p>
            </a>
          </li>
        ))}
      </ul>
      <a
        className="inline-flex min-h-11 items-center font-semibold"
        href={SITE.blogPath}
      >
        <span className="mk">All writing</span>
      </a>
    </Section>
  );
}
