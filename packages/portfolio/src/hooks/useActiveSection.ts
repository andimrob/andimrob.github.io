import { useEffect, useState } from "react";

const ACTIVE_LINE = 0.38;
const BOTTOM_SLACK = 4;

function sectionInView(ids: readonly string[]) {
  const atBottom =
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - BOTTOM_SLACK;
  if (atBottom) return ids[ids.length - 1];

  let current = ids[0];
  for (const id of ids) {
    const section = document.getElementById(id);
    if (
      section &&
      section.getBoundingClientRect().top < window.innerHeight * ACTIVE_LINE
    ) {
      current = id;
    }
  }
  return current;
}

export function useActiveSection<Id extends string>(ids: readonly Id[]): Id {
  const [active, setActive] = useState<Id>(ids[0]);

  useEffect(() => {
    let queued = false;
    const update = () => {
      queued = false;
      setActive(sectionInView(ids) as Id);
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ids]);

  return active;
}
