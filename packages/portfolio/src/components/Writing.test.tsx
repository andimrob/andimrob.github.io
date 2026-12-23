import { render, screen } from "@testing-library/react";
import { Writing } from "./Writing";

describe("Writing", () => {
  it("marks every sample post as a placeholder", () => {
    render(<Writing />);
    const titles = screen.getAllByRole("heading", { level: 3 });
    expect(titles.length).toBeGreaterThan(0);
    for (const title of titles) {
      expect(title).toHaveTextContent("Sample");
    }
  });

  it("links to the blog", () => {
    render(<Writing />);
    expect(screen.getByRole("link", { name: "All writing" })).toHaveAttribute(
      "href",
      "/blog/",
    );
  });
});
