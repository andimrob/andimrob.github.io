import type { PointerEvent } from "react";
import { NameTag } from "../NameTag";
import { compact, highlight } from "./highlight";
import keyHandlingSource from "./useXRay.ts?raw";

const PEEK_HTML = highlight(compact(keyHandlingSource).repeat(4));

function moveLens(event: PointerEvent<HTMLDivElement>) {
  const figure = event.currentTarget;
  const box = figure.getBoundingClientRect();
  figure.style.setProperty("--lens-x", `${event.clientX - box.left}px`);
  figure.style.setProperty("--lens-y", `${event.clientY - box.top}px`);
}

export function LensFigure({ className = "" }: { className?: string }) {
  return (
    <div
      className={`lens-figure ${className}`}
      role="img"
      aria-label="The name tag, with a round lens showing the code behind it"
      onPointerMove={moveLens}
    >
      <NameTag animate={false} />
      <pre
        className="lens-figure-code xray-code"
        dangerouslySetInnerHTML={{ __html: PEEK_HTML }}
      />
      <i className="lens-figure-ring" />
    </div>
  );
}
