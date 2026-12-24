import { render, screen } from "@testing-library/react";
import { App } from "./App";
import { POSTS } from "./posts";

describe("blog App", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation(() => ({ matches: true }));
  });

  it("shows the list of posts at /blog/", () => {
    render(<App pathname="/blog/" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Writing" }),
    ).toBeInTheDocument();
  });

  it("shows each post at its own address", () => {
    const [post] = POSTS;
    render(<App pathname={post.path} />);
    expect(
      screen.getByRole("heading", { level: 1, name: post.title }),
    ).toBeInTheDocument();
  });

  it("says so when there is no post at an address", () => {
    render(<App pathname="/blog/not-a-post/" />);
    expect(
      screen.getByRole("heading", { level: 1, name: "No post here" }),
    ).toBeInTheDocument();
  });
});
