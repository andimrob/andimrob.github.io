import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { loadSource } from "./source";
import { useXRay, XRayContext } from "./XRayContext";
import { useXRayKeys } from "./useXRay";

interface Point {
  x: number;
  y: number;
}

function screenCenter(): Point {
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

function XRayLens({ start }: { start: Point | null }) {
  const lensRef = useRef<HTMLDivElement>(null);
  const codeRef = useRef<HTMLPreElement>(null);
  const rollRef = useRef(() => {});
  const [source, setSource] = useState("");

  useEffect(() => {
    let current = true;
    loadSource().then((html) => current && setSource(html));
    return () => {
      current = false;
    };
  }, []);

  useEffect(() => {
    const lens = lensRef.current!;
    const place = ({ x, y }: Point) => {
      lens.style.setProperty("--x", `${x}px`);
      lens.style.setProperty("--y", `${y}px`);
    };
    const roll = () => {
      const code = codeRef.current;
      if (!code) return;
      const page = document.documentElement.scrollHeight - window.innerHeight;
      const overflow = Math.max(0, code.offsetHeight - window.innerHeight);
      const fraction = page > 0 ? Math.min(window.scrollY / page, 1) : 0;
      code.style.transform = `translateY(${-fraction * overflow}px)`;
    };
    rollRef.current = roll;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "touch")
        place({ x: event.clientX, y: event.clientY });
    };
    const onTouch = (event: TouchEvent) => {
      if ((event.target as Element).closest?.("button")) return;
      const touch = event.touches[0];
      place({ x: touch.clientX, y: touch.clientY });
    };

    place(start ?? screenCenter());
    roll();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("scroll", roll, { passive: true });
    window.addEventListener("resize", roll);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", roll);
      window.removeEventListener("resize", roll);
    };
  }, [start]);

  useEffect(() => {
    rollRef.current();
  }, [source]);

  return (
    <div ref={lensRef} className="xray" aria-hidden="true">
      <div className="xray-film">
        <pre
          ref={codeRef}
          data-testid="xray-film"
          className="xray-code"
          dangerouslySetInnerHTML={{ __html: source }}
        />
      </div>
      <div className="xray-ring" />
    </div>
  );
}

export function XRayProvider({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [start, setStart] = useState<Point | null>(null);
  const lastPointer = useRef<Point | null>(null);

  useEffect(() => {
    const remember = (event: PointerEvent) => {
      if (event.pointerType !== "touch") {
        lastPointer.current = { x: event.clientX, y: event.clientY };
      }
    };
    window.addEventListener("pointermove", remember, { passive: true });
    return () => window.removeEventListener("pointermove", remember);
  }, []);

  const set = useCallback((next: boolean, centered = false) => {
    setStart(centered ? null : lastPointer.current);
    setOn(next);
    setAnnouncement(next ? "X-ray on" : "X-ray off");
  }, []);

  const toggle = useCallback(
    ({ centered = false } = {}) => set(!on, centered),
    [on, set],
  );
  const close = useCallback(() => set(false), [set]);

  useXRayKeys({ on, toggle, close });

  return (
    <XRayContext.Provider value={{ on, toggle }}>
      {children}
      {on && <XRayLens start={start} />}
      {on && (
        <button type="button" className="xray-off" onClick={close}>
          Turn off X-ray
        </button>
      )}
      <div role="status" className="sr-only">
        {announcement}
      </div>
    </XRayContext.Provider>
  );
}

function openedWithoutPointer(event: MouseEvent) {
  return (
    event.detail === 0 || window.matchMedia?.("(hover: none)").matches === true
  );
}

interface XRayButtonProps {
  className?: string;
  children?: ReactNode;
}

export function XRayButton({
  className = "xray-button",
  children,
}: XRayButtonProps) {
  const { on, toggle } = useXRay();

  return (
    <button
      type="button"
      className={className}
      aria-pressed={on}
      onClick={(event) => toggle({ centered: openedWithoutPointer(event) })}
    >
      {children ?? (
        <>
          <span className="pointer-only">
            Press <kbd>X</kbd> to X-ray this page
          </span>
          <span className="touch-only">X-ray this page</span>
        </>
      )}
    </button>
  );
}
