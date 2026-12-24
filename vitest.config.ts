import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: ["portfolio", "blog", "shared", "scripts"],
  },
});
