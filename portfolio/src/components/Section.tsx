import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2
        id={`${id}-title`}
        className="mb-5.5 text-[32px] font-bold tracking-[-0.02em]"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
