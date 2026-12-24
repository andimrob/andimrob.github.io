import { ABOUT } from "../content";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About">
      <p className="mb-4.5 text-[clamp(20px,2.3vw,24px)] leading-[1.42] text-pretty text-paper">
        {ABOUT.lead}
      </p>
      <p className="max-w-[62ch]">{ABOUT.body}</p>
    </Section>
  );
}
