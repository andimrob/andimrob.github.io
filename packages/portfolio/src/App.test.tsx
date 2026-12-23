import { render, screen } from "@testing-library/react";
import { App } from "./App";

describe("portfolio App", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  it("has a section for each part of the jump menu", () => {
    render(<App />);
    for (const name of ["About", "Experience", "Projects", "Writing"]) {
      expect(
        screen.getByRole("heading", { level: 2, name }),
      ).toBeInTheDocument();
    }
  });

  it("lets keyboard users skip to the content", () => {
    render(<App />);
    expect(
      screen.getByRole("link", { name: "Skip to content" }),
    ).toHaveAttribute("href", "#about");
  });

  it("shows the current year in the footer", () => {
    render(<App />);
    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      `© ${new Date().getFullYear()} Robert Blakey`,
    );
  });
});
