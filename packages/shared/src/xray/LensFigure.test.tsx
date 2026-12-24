import { fireEvent, render, screen } from "@testing-library/react";
import { LensFigure } from "./LensFigure";

describe("LensFigure", () => {
  it("describes itself as one image", () => {
    render(<LensFigure />);
    expect(
      screen.getByRole("img", { name: /name tag.*lens.*code/i }),
    ).toBeInTheDocument();
  });

  it("shows real, colored source code through the lens", () => {
    const { container } = render(<LensFigure />);
    const code = container.querySelector("pre")!;
    expect(code.textContent).toMatch(/useXRayKeys/);
    expect(code.querySelector("span[style*='color']")).not.toBeNull();
  });

  it("moves the lens with the pointer", () => {
    render(<LensFigure />);
    const figure = screen.getByRole("img");
    figure.getBoundingClientRect = () => ({ left: 10, top: 20 }) as DOMRect;
    fireEvent.pointerMove(figure, { clientX: 110, clientY: 70 });
    expect(figure.style.getPropertyValue("--lens-x")).toBe("100px");
    expect(figure.style.getPropertyValue("--lens-y")).toBe("50px");
  });
});
