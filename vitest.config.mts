import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    {
      name: "resolve-server-only",
      resolveId(id) {
        return id === "server-only" ? id : null;
      },
    },
  ],
});
