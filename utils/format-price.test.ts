import { describe, expect, it } from "vitest";

import { formatPrice } from "./format-price";

describe("formatPrice", () => {
  it("formats euros as in the catalog design", () => {
    expect(formatPrice(4.95, "EUR")).toBe("€4.95");
    expect(formatPrice(10.5, "EUR")).toBe("€10.50");
  });

  it("uses the requested currency", () => {
    expect(formatPrice(4.95, "GBP")).toBe("£4.95");
  });

  it("formats a calculated total", () => {
    expect(formatPrice(4.95 * 3, "EUR")).toBe("€14.85");
  });
});
