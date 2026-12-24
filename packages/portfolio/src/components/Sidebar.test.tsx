import { render, screen, within } from "@testing-library/react";
import { Sidebar } from "./Sidebar";

describe("Sidebar", () => {
  it("names the site owner and their role", () => {
    render(<Sidebar active="about" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Robert Blakey" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Software Engineer & Creative Problem Solver"),
    ).toBeInTheDocument();
  });

  it("jumps to each section", () => {
    render(<Sidebar active="about" />);
    const nav = screen.getByRole("navigation", { name: "Sections" });
    const hrefs = within(nav)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
    expect(hrefs).toEqual([
      ["About", "#about"],
      ["Experience", "#experience"],
      ["Projects", "#projects"],
      ["Writing", "#writing"],
    ]);
  });

  it("marks the section in view", () => {
    render(<Sidebar active="projects" />);
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it.each([
    ["GitHub", "https://github.com/andimrob"],
    ["Bluesky", "https://bsky.app/profile/robertblakey.com"],
    ["LinkedIn", "https://www.linkedin.com/in/robblakey/"],
  ])("links to %s with an icon", (name, href) => {
    render(<Sidebar active="about" />);
    const link = screen.getByRole("link", { name });
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link.querySelector("svg")).not.toBeNull();
  });

  it("makes the name tag a link to the top of the page", () => {
    render(<Sidebar active="about" />);
    expect(
      screen.getByRole("link", { name: "Robert Blakey, home" }),
    ).toHaveAttribute("href", "#top");
  });

  it("offers the X-ray, with a button for touch screens", () => {
    render(<Sidebar active="about" />);
    expect(
      screen.getByRole("button", { name: /x-ray this page/i }),
    ).toHaveAttribute("aria-pressed", "false");
  });
});
