import { act, renderHook } from "@testing-library/react";
import { useHideOnScroll } from "./useHideOnScroll";

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
}

describe("useHideOnScroll", () => {
  beforeEach(() => {
    scrollTo(0);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      cb(0);
      return 0;
    });
  });

  it("shows the bar at first", () => {
    const { result } = renderHook(() => useHideOnScroll());
    expect(result.current).toBe(false);
  });

  it("hides the bar when the reader scrolls down past the top", () => {
    const { result } = renderHook(() => useHideOnScroll());
    scrollTo(400);
    expect(result.current).toBe(true);
  });

  it("keeps the bar near the top of the page", () => {
    const { result } = renderHook(() => useHideOnScroll());
    scrollTo(100);
    expect(result.current).toBe(false);
  });

  it("brings the bar back when the reader scrolls up", () => {
    const { result } = renderHook(() => useHideOnScroll());
    scrollTo(400);
    scrollTo(300);
    expect(result.current).toBe(false);
  });

  it("ignores tiny movements", () => {
    const { result } = renderHook(() => useHideOnScroll());
    scrollTo(400);
    scrollTo(397);
    expect(result.current).toBe(true);
  });
});
