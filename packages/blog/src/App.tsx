import { CursorGlow, NameTag, SITE } from "@robertblakey/shared";

export function App() {
  return (
    <>
      <CursorGlow dim />
      <header className="relative z-10 mx-auto flex max-w-310 items-center px-5 py-3.5 md:px-16">
        <a
          className="flex min-h-11 items-center gap-3.5 font-medium text-soft hover:text-paper"
          href="/"
        >
          <NameTag
            animate={false}
            className="w-16 flex-none -rotate-[2.5deg] filter-none"
          />
          <span className="mk">{SITE.name}</span>
        </a>
      </header>
      <main className="relative z-10 mx-auto max-w-175 px-5 py-16">
        <h1 className="text-5xl font-bold tracking-tight">Writing</h1>
      </main>
    </>
  );
}
