import { loadSource, resetSourceCache } from "./source";

function serve(files: Record<string, string>) {
  const fetchMock = vi.fn(async (url: string) => {
    const path = new URL(url).pathname;
    if (!(path in files)) throw new Error(`no ${path}`);
    return { text: async () => files[path] } as Response;
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

describe("loadSource", () => {
  beforeEach(() => {
    resetSourceCache();
    document.head.innerHTML = `
      <script type="module" src="/assets/app.js"></script>
      <link rel="stylesheet" href="/assets/app.css" />
      <link rel="stylesheet" href="https://fonts.example.com/font.css" />`;
  });

  it("colors the page's own scripts and styles", async () => {
    serve({
      "/assets/app.js": "const a = 1;",
      "/assets/app.css": ".x{color:red}",
    });
    const html = await loadSource();
    expect(html).toContain("const");
    expect(html).toContain(".x");
  });

  it("skips files from other sites", async () => {
    const fetchMock = serve({ "/assets/app.js": "a", "/assets/app.css": "b" });
    await loadSource();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("fetches only once", async () => {
    const fetchMock = serve({ "/assets/app.js": "a", "/assets/app.css": "b" });
    await loadSource();
    await loadSource();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("keeps going when a file fails to load", async () => {
    serve({ "/assets/app.css": ".still{}" });
    expect(await loadSource()).toContain(".still");
  });
});
