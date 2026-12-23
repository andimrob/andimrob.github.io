import { renderHook } from "@testing-library/react";
import { useScrollToHash } from "./useScrollToHash";

describe("useScrollToHash", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
    document.body.innerHTML = "";
  });

  it("scrolls to the section named in the address once the page renders", () => {
    document.body.innerHTML = '<section id="writing"></section>';
    const section = document.getElementById("writing")!;
    section.scrollIntoView = vi.fn();
    window.history.replaceState(null, "", "/#writing");
    renderHook(() => useScrollToHash());
    expect(section.scrollIntoView).toHaveBeenCalled();
  });

  it("does nothing without a hash", () => {
    expect(() => renderHook(() => useScrollToHash())).not.toThrow();
  });

  it("ignores a hash that names no element", () => {
    window.history.replaceState(null, "", "/#nowhere");
    expect(() => renderHook(() => useScrollToHash())).not.toThrow();
  });
});
