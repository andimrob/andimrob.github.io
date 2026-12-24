import {
  LensFigure,
  SampleBadge,
  SITE,
  XRayButton,
} from "@robertblakey/shared";
import { SAMPLE_PROJECTS } from "../content";
import { Section } from "./Section";

const titleClass = "text-[23px] leading-tight font-bold tracking-[-0.01em]";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <article className="pt-1.5 pb-7.5">
        <LensFigure className="mb-6" />
        <h3 className={titleClass}>This site</h3>
        <p className="mt-2 max-w-[62ch]">
          Personal portfolio built with React, TypeScript, and Tailwind CSS,
          with a cursor glow and an X-ray source code Easter egg.
        </p>
        <div className="mt-2 flex flex-wrap gap-x-6.5">
          <a
            className="inline-flex min-h-11 items-center font-semibold"
            href={SITE.source}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="mk">See the code</span>
          </a>
          <XRayButton className="inline-flex min-h-11 cursor-pointer items-center font-semibold text-paper">
            <span className="mk">Try the X-ray</span>
          </XRayButton>
        </div>
      </article>
      <div className="grid gap-x-8 md:grid-cols-2">
        {SAMPLE_PROJECTS.map((project) => (
          <article key={project.title} className="lit pt-6.5 pb-7.5">
            <h3 className={titleClass}>
              {project.title}
              <SampleBadge />
            </h3>
            <p className="mt-2">{project.summary}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
