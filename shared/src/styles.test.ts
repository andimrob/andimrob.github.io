// @vitest-environment node
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("./styles.css", import.meta.url), "utf8");

const approvedPalette = {
  bg: "#1f1118",
  deep: "#170b11",
  wine: "#4c1a22",
  line: "#4a333b",
  paper: "#f5f0eb",
  soft: "#cbbab7",
  red: "#c0392b",
  coral: "#ff7a66",
};

describe("shared styles", () => {
  it.each(Object.entries(approvedPalette))(
    "defines the approved %s color as a theme token",
    (name, hex) => {
      expect(css).toContain(`--color-${name}: ${hex};`);
    },
  );

  it("uses the approved typefaces", () => {
    expect(css).toMatch(/--font-sans:\s*"Hanken Grotesk Variable"/);
    expect(css).toMatch(/--font-mono:\s*"JetBrains Mono Variable"/);
  });

  it("puts the desktop layout at 960px", () => {
    expect(css).toContain("--breakpoint-lg: 60rem;");
  });
});
