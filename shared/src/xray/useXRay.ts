import { useEffect } from "react";

const TYPING_FIELDS = new Set(["INPUT", "TEXTAREA", "SELECT"]);

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return TYPING_FIELDS.has(target.tagName) || target.isContentEditable;
}

interface XRayKeys {
  on: boolean;
  toggle: () => void;
  close: () => void;
}

export function useXRayKeys({ on, toggle, close }: XRayKeys) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (on) close();
        return;
      }
      if (event.key.toLowerCase() !== "x") return;
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey)
        return;
      if (isTyping(event.target)) return;
      toggle();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [on, toggle, close]);
}
