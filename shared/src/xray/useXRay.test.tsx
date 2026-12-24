import { act, renderHook } from "@testing-library/react";
import { useXRayKeys } from "./useXRay";

function press(
  key: string,
  init: KeyboardEventInit = {},
  target: EventTarget = window,
) {
  act(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, ...init }),
    );
  });
}

function setUp(on = false) {
  const toggle = vi.fn();
  const close = vi.fn();
  const view = renderHook(
    ({ active }) => useXRayKeys({ on: active, toggle, close }),
    {
      initialProps: { active: on },
    },
  );
  return { toggle, close, ...view };
}

describe("useXRayKeys", () => {
  it("toggles on X", () => {
    const { toggle } = setUp();
    press("x");
    press("X", { shiftKey: true });
    expect(toggle).toHaveBeenCalledTimes(2);
  });

  it("leaves Ctrl, Alt and Command shortcuts alone", () => {
    const { toggle } = setUp();
    press("x", { ctrlKey: true });
    press("x", { metaKey: true });
    press("x", { altKey: true });
    expect(toggle).not.toHaveBeenCalled();
  });

  it("ignores a held key", () => {
    const { toggle } = setUp();
    press("x", { repeat: true });
    expect(toggle).not.toHaveBeenCalled();
  });

  it.each(["input", "textarea", "select"])(
    "ignores X while typing in a %s",
    (tag) => {
      const { toggle } = setUp();
      const field = document.createElement(tag);
      document.body.append(field);
      press("x", {}, field);
      expect(toggle).not.toHaveBeenCalled();
      field.remove();
    },
  );

  it("closes on Escape while open", () => {
    const { close } = setUp(true);
    press("Escape");
    expect(close).toHaveBeenCalledTimes(1);
  });

  it("does nothing on Escape while closed", () => {
    const { close } = setUp(false);
    press("Escape");
    expect(close).not.toHaveBeenCalled();
  });
});
