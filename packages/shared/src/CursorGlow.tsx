import { useEffect, useRef } from "react";

const EASING = 0.16;
const SETTLE_DISTANCE = 0.5;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CursorGlow({ dim = false }: { dim?: boolean }) {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const target = {
      x: window.innerWidth * 0.24,
      y: window.innerHeight * 0.26,
    };
    const light = { ...target };
    let easing = false;

    const place = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${light.x}px, ${light.y}px, 0)`;
      }
      root.style.setProperty("--light-x", `${light.x}px`);
      root.style.setProperty("--light-y", `${light.y}px`);
    };

    const step = () => {
      light.x += (target.x - light.x) * EASING;
      light.y += (target.y - light.y) * EASING;
      const remaining =
        Math.abs(target.x - light.x) + Math.abs(target.y - light.y);
      if (remaining < SETTLE_DISTANCE) {
        Object.assign(light, target);
        easing = false;
      }
      place();
      if (easing) requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (prefersReducedMotion()) {
        Object.assign(light, target);
        place();
      } else if (!easing) {
        easing = true;
        requestAnimationFrame(step);
      }
    };

    place();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className={`glow ${dim ? "glow-dim" : ""}`}
      aria-hidden="true"
    />
  );
}
