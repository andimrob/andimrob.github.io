import { parsePost } from "./posts";
import { pageFor } from "./routes";

const posts = [
  parsePost("../posts/first.md", "---\ntitle: First\nsummary: One\n---\nBody"),
];

describe("pageFor", () => {
  it("shows the index at /blog/", () => {
    expect(pageFor("/blog/", posts)).toEqual({ kind: "index" });
  });

  it("shows the index without the trailing slash too", () => {
    expect(pageFor("/blog", posts)).toEqual({ kind: "index" });
  });

  it("shows a post at its own address", () => {
    expect(pageFor("/blog/first/", posts)).toEqual({
      kind: "post",
      post: posts[0],
    });
  });

  it("finds the post without the trailing slash", () => {
    expect(pageFor("/blog/first", posts)).toMatchObject({ kind: "post" });
  });

  it("reports an unknown post as missing", () => {
    expect(pageFor("/blog/nope/", posts)).toEqual({ kind: "missing" });
  });
});
