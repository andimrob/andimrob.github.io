import { render, screen } from "@testing-library/react";
import { parsePost } from "../posts";
import { PostPage } from "./PostPage";

const post = (fields: string) =>
  parsePost(
    "../posts/lens.md",
    `---\ntitle: How the lens works\nsummary: It clips a circle.\n${fields}\n---\n\nThe page has a second layer.`,
  );

describe("PostPage", () => {
  it("shows the title, summary and body", () => {
    render(<PostPage post={post("date: 2026-03-04")} />);
    expect(
      screen.getByRole("heading", { level: 1, name: "How the lens works" }),
    ).toBeInTheDocument();
    expect(screen.getByText("It clips a circle.")).toBeInTheDocument();
    expect(
      screen.getByText("The page has a second layer."),
    ).toBeInTheDocument();
  });

  it("shows the date and reading time", () => {
    render(<PostPage post={post("date: 2026-03-04")} />);
    const date = screen.getByText("March 4, 2026");
    expect(date.tagName).toBe("TIME");
    expect(date).toHaveAttribute("datetime", "2026-03-04");
    expect(screen.getByText("1 minute read")).toBeInTheDocument();
  });

  it("says the reading time the way people say it", () => {
    const longPost = parsePost(
      "../posts/long.md",
      `---\ntitle: Long\nsummary: Long.\n---\n\n${"word ".repeat(660)}`,
    );
    render(<PostPage post={longPost} />);
    expect(screen.getByText("3 minute read")).toBeInTheDocument();
  });

  it("marks a sample post", () => {
    render(<PostPage post={post("sample: true")} />);
    expect(screen.getByText("Sample post")).toBeInTheDocument();
  });

  it("has a small top bar back to the home page and the blog", () => {
    render(<PostPage post={post("")} />);
    expect(screen.getByRole("link", { name: "Robert Blakey" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getByRole("link", { name: "Writing" })).toHaveAttribute(
      "href",
      "/blog/",
    );
  });

  it("does not repeat the big name heading from the home page", () => {
    render(<PostPage post={post("")} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("offers the X-ray at the end of the post", () => {
    render(<PostPage post={post("")} />);
    expect(
      screen.getByRole("button", { name: /x-ray this page/i }),
    ).toBeInTheDocument();
  });
});
