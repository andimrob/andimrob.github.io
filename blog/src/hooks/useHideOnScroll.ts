import { useEffect, useState } from "react";

const ALWAYS_SHOWN_ABOVE = 120;
const MIN_MOVEMENT = 6;

export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let queued = false;

    const update = () => {
      queued = false;
      const y = window.scrollY;
      if (Math.abs(y - lastY) <= MIN_MOVEMENT) return;
      setHidden(y > lastY && y > ALWAYS_SHOWN_ABOVE);
      lastY = y;
    };
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", queue, { passive: true });
    return () => window.removeEventListener("scroll", queue);
  }, []);

  return hidden;
}
