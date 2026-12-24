import { parseFrontmatter } from "./frontmatter";

describe("parseFrontmatter", () => {
  it("splits the fields from the body", () => {
    const { fields, body } = parseFrontmatter(
      "---\ntitle: Hello\nsummary: A short one\n---\n\nThe body.\n",
    );
    expect(fields).toEqual({ title: "Hello", summary: "A short one" });
    expect(body).toBe("The body.\n");
  });

  it("reads true and false as booleans", () => {
    const { fields } = parseFrontmatter(
      "---\nsample: true\ndraft: false\n---\n",
    );
    expect(fields).toEqual({ sample: true, draft: false });
  });

  it("keeps colons that are part of the value", () => {
    const { fields } = parseFrontmatter(
      "---\ntitle: Ruby: a love story\n---\n",
    );
    expect(fields.title).toBe("Ruby: a love story");
  });

  it("removes quotes around a value", () => {
    const { fields } = parseFrontmatter('---\ntitle: "Quoted: yes"\n---\n');
    expect(fields.title).toBe("Quoted: yes");
  });

  it("treats a file without frontmatter as all body", () => {
    expect(parseFrontmatter("Just text")).toEqual({
      fields: {},
      body: "Just text",
    });
  });
});
