import { render, screen } from "@testing-library/react";
import { POSTS } from "@robertblakey/blog/posts";
import { Writing } from "./Writing";

describe("Writing", () => {
  it("links each recent post to its own page on the blog", () => {
    render(<Writing />);
    for (const post of POSTS.slice(0, 3)) {
      expect(
        screen.getByRole("link", { name: new RegExp(post.title) }),
      ).toHaveAttribute("href", post.path);
    }
  });

  it("shows at most three posts", () => {
    render(<Writing />);
    expect(
      screen.getAllByRole("heading", { level: 3 }).length,
    ).toBeLessThanOrEqual(3);
  });

  it("marks sample posts as placeholders", () => {
    render(<Writing />);
    const samples = POSTS.slice(0, 3).filter((post) => post.sample);
    expect(screen.queryAllByText("Sample")).toHaveLength(samples.length);
  });

  it("links to the blog", () => {
    render(<Writing />);
    expect(screen.getByRole("link", { name: "All writing" })).toHaveAttribute(
      "href",
      "/blog/",
    );
  });
});
