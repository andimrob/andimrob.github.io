import { fireEvent, render } from "@testing-library/react";
import { useTilt } from "./useTilt";

function TiltCard() {
  const tilt = useTilt<HTMLAnchorElement>();
  return (
    <a href="/" data-testid="card" {...tilt}>
      card
    </a>
  );
}

function setUp(reduceMotion = false) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduceMotion && query.includes("reduce"),
  }));
  const { getByTestId } = render(<TiltCard />);
  const card = getByTestId("card");
  card.getBoundingClientRect = () =>
    ({ left: 0, top: 0, width: 200, height: 100 }) as DOMRect;
  return card;
}

const pointer = (x: number, y: number, pointerType = "mouse") => ({
  clientX: x,
  clientY: y,
  pointerType,
});

describe("useTilt", () => {
  it("leans toward the pointer and moves the sheen with it", () => {
    const card = setUp();
    fireEvent.pointerMove(card, pointer(200, 0));
    expect(card.style.getPropertyValue("--tilt-y")).toBe("9deg");
    expect(card.style.getPropertyValue("--tilt-x")).toBe("7deg");
    expect(card.style.getPropertyValue("--sheen-x")).toBe("100%");
    expect(card.style.getPropertyValue("--sheen-y")).toBe("0%");
  });

  it("settles back when the pointer leaves", () => {
    const card = setUp();
    fireEvent.pointerMove(card, pointer(200, 0));
    fireEvent.pointerLeave(card);
    expect(card.style.getPropertyValue("--tilt-y")).toBe("0deg");
    expect(card.style.getPropertyValue("--tilt-x")).toBe("0deg");
  });

  it("does not lean for touch", () => {
    const card = setUp();
    fireEvent.pointerMove(card, pointer(200, 0, "touch"));
    expect(card.style.getPropertyValue("--tilt-y")).toBe("");
  });

  it("does not lean when the visitor prefers less motion", () => {
    const card = setUp(true);
    fireEvent.pointerMove(card, pointer(200, 0));
    expect(card.style.getPropertyValue("--tilt-y")).toBe("");
  });
});
