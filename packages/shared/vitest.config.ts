import { defineProject } from "vitest/config";

export default defineProject({
  test: {
    name: "shared",
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
});
