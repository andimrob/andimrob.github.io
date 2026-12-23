import { render, screen } from "@testing-library/react";
import { Experience } from "./Experience";

describe("Experience", () => {
  it("lists each employer with its years", () => {
    render(<Experience />);
    const employers = screen
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(employers).toEqual([
      "Betterment2018 to now",
      "Upright (Fund That Flip)2015 to 2018",
      "JPMorgan Chase2010 to 2013",
    ]);
  });

  it("lists every Betterment role", () => {
    render(<Experience />);
    for (const role of [
      "Staff Software Engineer",
      "Senior Software Engineer",
      "Engineering Manager",
    ]) {
      expect(screen.getByText(role)).toBeInTheDocument();
    }
  });

  it("groups skills by area", () => {
    render(<Experience />);
    expect(screen.getByText("Frontend")).toBeInTheDocument();
    expect(screen.getByText("Tools and DevOps")).toBeInTheDocument();
  });
});
