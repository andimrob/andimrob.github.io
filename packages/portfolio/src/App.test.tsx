import { fireEvent, render, screen } from "@testing-library/react";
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

  it("turns on the X-ray when X is pressed", async () => {
    render(<App />);
    fireEvent.keyDown(window, { key: "x" });
    expect(
      await screen.findByRole("button", { name: "Turn off X-ray" }),
    ).toBeInTheDocument();
  });
});
