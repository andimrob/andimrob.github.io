import { JOBS, SKILLS } from "../content";
import { Section } from "./Section";

const yearsClass =
  "text-base font-normal whitespace-nowrap text-soft tabular-nums";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {JOBS.map((job) => {
        const promoted = job.roles.length > 1;
        return (
          <article key={job.company} className="lit pt-6.5 pb-7.5">
            <h3 className="flex flex-wrap justify-between gap-x-5 gap-y-1 text-[23px] font-bold tracking-[-0.01em]">
              <span>{job.company}</span>
              <span className={yearsClass}>{job.years}</span>
            </h3>
            {promoted ? (
              <ol className="mt-3.5">
                {job.roles.map((role) => (
                  <li
                    key={role.title}
                    className="flex justify-between gap-5 py-2.25 font-medium text-paper"
                  >
                    <span>{role.title}</span>
                    <span className={yearsClass}>{role.years}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-2 font-medium text-paper">
                {job.roles[0].title}
              </p>
            )}
            {job.summary && (
              <p className="mt-2.5 max-w-[62ch]">{job.summary}</p>
            )}
            <p className="mt-2.5 text-[15px] text-quiet">{job.tech}</p>
          </article>
        );
      })}
      <dl className="lit grid grid-cols-2 gap-x-8 gap-y-5.5 pt-7">
        {SKILLS.map((skill) => (
          <div key={skill.area}>
            <dt className="font-semibold text-paper">{skill.area}</dt>
            <dd className="text-[15.5px] leading-normal">{skill.items}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
