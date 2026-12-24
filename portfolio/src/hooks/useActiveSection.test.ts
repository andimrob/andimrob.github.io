import { act, renderHook } from "@testing-library/react";
import { useActiveSection } from "./useActiveSection";

const ids = ["about", "experience", "projects"];

function placeSections(tops: number[]) {
  document.body.innerHTML = ids
    .map((id) => `<section id="${id}"></section>`)
    .join("");
  ids.forEach((id, index) => {
    document.getElementById(id)!.getBoundingClientRect = () =>
      ({ top: tops[index] }) as DOMRect;
  });
}

function scrollTo(y: number, pageHeight = 5000) {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  Object.defineProperty(document.documentElement, "scrollHeight", {
    value: pageHeight,
    configurable: true,
  });
  act(() => {
    window.dispatchEvent(new Event("scroll"));
  });
}

describe("useActiveSection", () => {
  beforeEach(() => {
    window.innerHeight = 1000;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      cb(0);
      return 0;
    });
  });

  it("starts on the first section", () => {
    placeSections([0, 1200, 2400]);
    const { result } = renderHook(() => useActiveSection(ids));
    expect(result.current).toBe("about");
  });

  it("moves to a section once its top passes the upper part of the screen", () => {
    placeSections([-900, 300, 1500]);
    const { result } = renderHook(() => useActiveSection(ids));
    scrollTo(900);
    expect(result.current).toBe("experience");
  });

  it("stays on the previous section while the next is still low on the screen", () => {
    placeSections([-900, 500, 1700]);
    const { result } = renderHook(() => useActiveSection(ids));
    scrollTo(900);
    expect(result.current).toBe("about");
  });

  it("picks the last section at the bottom of the page, even when it is short", () => {
    placeSections([-3000, -1800, 700]);
    const { result } = renderHook(() => useActiveSection(ids));
    scrollTo(4000, 5000);
    expect(result.current).toBe("projects");
  });
});
