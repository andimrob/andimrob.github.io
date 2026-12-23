import { render, screen } from "@testing-library/react";
import { App } from "./App";

describe("blog App", () => {
  it("is titled Writing", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Writing" }),
    ).toBeInTheDocument();
  });

  it("links back to the portfolio", () => {
    render(<App />);
    expect(
      screen.getByRole("link", { name: /robert blakey/i }),
    ).toHaveAttribute("href", "/");
  });
});
