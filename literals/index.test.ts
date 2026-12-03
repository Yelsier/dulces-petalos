import { describe, expect, it } from "vitest";

import { t } from "./index";

describe("Spanish messages", () => {
  it("renders static messages", () => {
    expect(t("products.search")).toBe("Busca en nuestra tienda");
  });

  it("interpolates named values and preserves Next.js title placeholders", () => {
    expect(t("site.description", { siteName: "Dulces Pétalos" })).toBe(
      "Catálogo de plantas de Dulces Pétalos.",
    );
    expect(t("site.titleTemplate", { siteName: "Dulces Pétalos" })).toBe(
      "%s | Dulces Pétalos",
    );
  });

  it.each([
    [0, "No se encontraron productos."],
    [1, "Se encontró 1 producto."],
    [2, "Se encontraron 2 productos."],
  ])("uses the Spanish plural form for %i products", (count, message) => {
    expect(t("products.resultsCount", { count })).toBe(message);
  });
});
