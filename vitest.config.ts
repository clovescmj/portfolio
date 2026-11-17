import { defineConfig } from "vitest/config";

/**
 * Unit tests cover pure logic only (no DOM, no React): the overlay's geometry
 * maths. Anything that needs a browser is checked in the browser.
 */
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
