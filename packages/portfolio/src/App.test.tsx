import { render, screen } from "@testing-library/react";
import { App } from "./App";

describe("portfolio App", () => {
  it("names the site owner", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Robert Blakey" }),
    ).toBeInTheDocument();
  });

  it("links to the blog", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: /writing/i })).toHaveAttribute(
      "href",
      "/blog/",
    );
  });
});
