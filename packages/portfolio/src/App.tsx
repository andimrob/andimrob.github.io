import { CursorGlow, SITE, XRayProvider } from "@robertblakey/shared";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Sidebar } from "./components/Sidebar";
import { Writing } from "./components/Writing";
import { SECTIONS } from "./content";
import { useActiveSection } from "./hooks/useActiveSection";
import { useScrollToHash } from "./hooks/useScrollToHash";

const SECTION_IDS = SECTIONS.map((section) => section.id);

export function App() {
  const active = useActiveSection(SECTION_IDS);
  useScrollToHash();

  return (
    <XRayProvider>
      <CursorGlow />
      <div className="home" id="top">
        <a className="skip-link" href="#about">
          Skip to content
        </a>
        <Sidebar active={active} />
        <main className="flow">
          <About />
          <Experience />
          <Projects />
          <Writing />
          <footer className="lit pt-8 pb-23 text-[15px]">
            © {new Date().getFullYear()} {SITE.name}
          </footer>
        </main>
      </div>
    </XRayProvider>
  );
}
