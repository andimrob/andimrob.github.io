import { render, screen } from "@testing-library/react";
import { parsePost } from "../posts";
import { BlogIndex } from "./BlogIndex";

const posts = [
  parsePost(
    "../posts/real.md",
    "---\ntitle: A real post\nsummary: Real.\ndate: 2026-01-02\n---\nBody",
  ),
  parsePost(
    "../posts/fake.md",
    "---\ntitle: A sample\nsummary: Fake.\nsample: true\n---\nBody",
  ),
];

describe("BlogIndex", () => {
  it("is titled Writing", () => {
    render(<BlogIndex posts={posts} />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Writing" }),
    ).toBeInTheDocument();
  });

  it("links each post to its own address", () => {
    render(<BlogIndex posts={posts} />);
    expect(screen.getByRole("link", { name: /A real post/ })).toHaveAttribute(
      "href",
      "/blog/real/",
    );
    expect(screen.getByRole("link", { name: /A sample/ })).toHaveAttribute(
      "href",
      "/blog/fake/",
    );
  });

  it("marks only the sample posts", () => {
    render(<BlogIndex posts={posts} />);
    expect(screen.getAllByText("Sample")).toHaveLength(1);
    expect(screen.getByRole("link", { name: /A sample/ })).toHaveTextContent(
      "Sample",
    );
  });
});
