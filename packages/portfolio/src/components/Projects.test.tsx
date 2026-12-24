import { render, screen } from "@testing-library/react";
import { Projects } from "./Projects";

describe("Projects", () => {
  it("links this site to its source", () => {
    render(<Projects />);
    expect(screen.getByRole("link", { name: "See the code" })).toHaveAttribute(
      "href",
      "https://github.com/andimrob/andimrob.github.io",
    );
  });

  it("marks the sample projects as placeholders", () => {
    render(<Projects />);
    expect(screen.getAllByText("Sample")).toHaveLength(2);
  });

  it("shows the lens on this site and lets visitors try the X-ray", () => {
    render(<Projects />);
    expect(screen.getByRole("img", { name: /lens/i })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Try the X-ray" }),
    ).toBeInTheDocument();
  });
});
