import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  plugins: [
    {
      name: "resolve-server-only",
      resolveId(id) {
        return id === "server-only" ? id : null;
      },
    },
  ],
});
