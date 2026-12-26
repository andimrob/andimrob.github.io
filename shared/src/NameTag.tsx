import { SIGNATURE_PATH } from "./signature";

const TAG_RED = "#c0392b";
const TAG_PAPER = "#f5f0eb";
const SIGNATURE_INK = "#1a1a2e";
// The font's pen line is thin, so a stroke thickens it to a marker's.
const MARKER_WIDTH = 6;

interface NameTagProps {
  animate?: boolean;
  className?: string;
}

export function NameTag({ animate = true, className = "" }: NameTagProps) {
  return (
    <span className={`tag ${className}`} aria-hidden="true">
      <svg viewBox="0 0 440 283">
        <rect width="440" height="283" rx="18" fill={TAG_RED} />
        <text
          className="tag-hello"
          x="220"
          y="60"
          fontSize="58"
          letterSpacing="1.5"
        >
          HELLO
        </text>
        <text
          className="tag-hello tag-hello-small"
          x="220"
          y="84"
          fontSize="22"
        >
          my name is
        </text>
        <rect y="96" width="440" height="166" fill={TAG_PAPER} />
      </svg>
      <svg
        viewBox="0 0 440 283"
        className={`tag-signature ${animate ? "tag-signing" : ""}`}
      >
        <path
          transform="translate(220 179) rotate(-2.5)"
          fill={SIGNATURE_INK}
          stroke={SIGNATURE_INK}
          strokeWidth={MARKER_WIDTH}
          strokeLinejoin="round"
          d={SIGNATURE_PATH}
        />
      </svg>
    </span>
  );
}
