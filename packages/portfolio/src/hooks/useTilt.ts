import type { PointerEvent } from "react";

const MAX_TILT_Y = 18;
const MAX_TILT_X = 14;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useTilt<T extends HTMLElement>() {
  const onPointerMove = (event: PointerEvent<T>) => {
    if (event.pointerType === "touch" || prefersReducedMotion()) return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    card.style.setProperty("--tilt-y", `${(x - 0.5) * MAX_TILT_Y}deg`);
    card.style.setProperty("--tilt-x", `${(0.5 - y) * MAX_TILT_X}deg`);
    card.style.setProperty("--sheen-x", `${x * 100}%`);
    card.style.setProperty("--sheen-y", `${y * 100}%`);
  };

  const onPointerLeave = (event: PointerEvent<T>) => {
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
  };

  return { onPointerMove, onPointerLeave };
}
