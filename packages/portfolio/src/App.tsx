import { CursorGlow, NameTag, SITE } from "@robertblakey/shared";

export function App() {
  return (
    <>
      <CursorGlow />
      <main className="relative z-10 mx-auto grid max-w-310 gap-6 px-5 py-16 md:px-16">
        <NameTag className="w-full max-w-85 -rotate-[2.5deg]" />
        <h1 className="text-5xl font-bold tracking-tight">{SITE.name}</h1>
        <p className="text-lg">{SITE.tagline}</p>
        <a className="w-fit font-semibold" href={SITE.blogPath}>
          <span className="mk">Writing</span>
        </a>
      </main>
    </>
  );
}
