import { render, screen } from "@testing-library/react";
import { SampleBadge } from "./SampleBadge";

describe("SampleBadge", () => {
  it("says Sample by default", () => {
    render(<SampleBadge />);
    expect(screen.getByText("Sample")).toBeInTheDocument();
  });

  it("can name the kind of placeholder", () => {
    render(<SampleBadge label="Sample post" />);
    expect(screen.getByText("Sample post")).toBeInTheDocument();
  });
});
