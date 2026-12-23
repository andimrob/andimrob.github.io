import { SampleBadge, SITE } from "@robertblakey/shared";
import { SAMPLE_POSTS } from "../content";
import { Section } from "./Section";

export function Writing() {
  return (
    <Section id="writing" title="Writing">
      <ul>
        {SAMPLE_POSTS.map((post) => (
          <li key={post.title} className="lit pt-6 pb-7">
            <h3 className="text-[23px] leading-tight font-bold tracking-[-0.01em]">
              {post.title}
              <SampleBadge />
            </h3>
            <p className="mt-2">{post.summary}</p>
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
