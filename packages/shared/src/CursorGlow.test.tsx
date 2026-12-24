import { act, render } from "@testing-library/react";
import { CursorGlow } from "./CursorGlow";

function movePointer(x: number, y: number, pointerType = "mouse") {
  const event = new MouseEvent("pointermove", { clientX: x, clientY: y });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  act(() => {
    window.dispatchEvent(event);
  });
}

function preferReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes("reduce"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

const lightX = () =>
  document.documentElement.style.getPropertyValue("--light-x");

describe("CursorGlow", () => {
  beforeEach(() => preferReducedMotion(true));

  it("is decorative", () => {
    const { container } = render(<CursorGlow />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("moves the light to the pointer", () => {
    const { container } = render(<CursorGlow />);
    movePointer(300, 200);
    expect((container.firstChild as HTMLElement).style.transform).toContain(
      "translate3d(300px, 200px, 0px)",
    );
  });

  it("shares the light position so hairlines can catch it", () => {
    render(<CursorGlow />);
    movePointer(120, 80);
    expect(lightX()).toBe("120px");
    expect(document.documentElement.style.getPropertyValue("--light-y")).toBe(
      "80px",
    );
  });

  it("ignores touches", () => {
    render(<CursorGlow />);
    movePointer(10, 10);
    movePointer(400, 400, "touch");
    expect(lightX()).toBe("10px");
  });

  it("eases toward the pointer when motion is allowed", () => {
    preferReducedMotion(false);
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      frames.push(cb);
      return frames.length;
    });
    render(<CursorGlow />);
    const start = parseFloat(lightX());
    movePointer(start + 100, 0);
    act(() => frames.shift()?.(0));
    const eased = parseFloat(lightX());
    expect(eased).toBeGreaterThan(start);
    expect(eased).toBeLessThan(start + 100);
  });

  it("can be dimmed for reading", () => {
    const { container } = render(<CursorGlow dim />);
    expect(container.firstChild).toHaveClass("glow-dim");
  });
});
