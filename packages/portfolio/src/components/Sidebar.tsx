import { NameTag, SITE, XRayButton } from "@robertblakey/shared";
import { SECTIONS, SOCIAL_LINKS, type SectionId } from "../content";
import { useTilt } from "../hooks/useTilt";
import { SocialIcon } from "./SocialIcon";

export function Sidebar({ active }: { active: SectionId }) {
  const tilt = useTilt<HTMLAnchorElement>();

  return (
    <header className="sidebar">
      <div className="sidebar-intro">
        <a
          className="name-card"
          href="#top"
          aria-label={`${SITE.name}, home`}
          {...tilt}
        >
          <NameTag />
        </a>
        <div className="sidebar-who">
          <h1 className="text-[clamp(40px,4.4vw,54px)] leading-none font-bold tracking-[-0.025em]">
            {SITE.name}
          </h1>
          <p className="mt-3 text-[19px] leading-[1.4] text-soft">
            {SITE.tagline}
          </p>
        </div>
        <div className="sidebar-foot">
          <ul className="flex gap-1">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  className="flex size-12 items-center text-soft transition-colors duration-200 hover:text-paper"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                >
                  <span className="mk block">
                    <SocialIcon name={link.icon} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <XRayButton />
        </div>
      </div>
      <nav className="jump" aria-label="Sections">
        <ul>
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={section.id === active ? "true" : undefined}
              >
                <span className="mk">{section.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
