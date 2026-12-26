import { render } from "@testing-library/react";
import { NameTag } from "./NameTag";

describe("NameTag", () => {
  it("reads HELLO my name is", () => {
    const { container } = render(<NameTag />);
    expect(container).toHaveTextContent("HELLO");
    expect(container).toHaveTextContent("my name is");
  });

  it("is hidden from screen readers, because the name is in the text nearby", () => {
    const { container } = render(<NameTag />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });

  it("signs the name with an animation by default", () => {
    const { container } = render(<NameTag />);
    expect(container.querySelector(".tag-signature")).toHaveClass(
      "tag-signing",
    );
  });

  it("can show the signature without the animation", () => {
    const { container } = render(<NameTag animate={false} />);
    expect(container.querySelector(".tag-signature")).not.toHaveClass(
      "tag-signing",
    );
  });

  it("thickens the signature to look like marker", () => {
    const { container } = render(<NameTag />);
    const signature = container.querySelector(".tag-signature path");
    expect(signature).toHaveAttribute("stroke-width", "6");
    expect(signature).toHaveAttribute(
      "stroke",
      signature?.getAttribute("fill"),
    );
  });

  it("uses the approved red", () => {
    const { container } = render(<NameTag />);
    expect(container.querySelector('rect[fill="#c0392b"]')).not.toBeNull();
  });
});
