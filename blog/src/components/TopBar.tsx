import { NameTag, SITE } from "@robertblakey/shared";
import { useHideOnScroll } from "../hooks/useHideOnScroll";

const linkClass =
  "flex min-h-11 items-center gap-3.5 text-base font-medium text-soft transition-colors hover:text-paper";

export function TopBar() {
  const hidden = useHideOnScroll();

  return (
    <header className={`top-bar ${hidden ? "top-bar-away" : ""}`}>
      <div className="mx-auto flex max-w-310 items-center justify-between px-[clamp(20px,5vw,64px)] py-3.5">
        <a className={linkClass} href="/">
          <NameTag animate={false} className="tag-small" />
          <span className="mk">{SITE.name}</span>
        </a>
        <a className={linkClass} href={SITE.blogPath}>
          <span className="mk">Writing</span>
        </a>
      </div>
    </header>
  );
}
