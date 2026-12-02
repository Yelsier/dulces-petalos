import { describe, expect, it } from "vitest";

import { resolvePath } from "./resolve-path";

describe("resolvePath", () => {
  it("preserves a path without parameters", () => {
    expect(resolvePath("/api/v1/product", {})).toBe("/api/v1/product");
  });

  it("substitutes and encodes each named segment", () => {
    expect(
      resolvePath("/groups/:group/products/:id", {
        group: "green/house",
        id: "rose.1 ?#",
      }),
    ).toBe("/groups/green%2Fhouse/products/rose.1%20%3F%23");
  });

  it("leaves the query string and fragment untouched", () => {
    expect(
      resolvePath("/products/:id?redirect=/:query#/:fragment", { id: "rose" }),
    ).toBe("/products/rose?redirect=/:query#/:fragment");
  });

  it("rejects a missing parameter", () => {
    expect(() => resolvePath("/products/:id", {})).toThrow(
      "Missing or empty API path parameter: id",
    );
  });

  it("rejects an empty parameter", () => {
    expect(() => resolvePath("/products/:id", { id: "" })).toThrow(
      "Missing or empty API path parameter: id",
    );
  });

  it("rejects parameters inherited from the prototype", () => {
    const pathParams = Object.setPrototypeOf({}, { id: "rose" });

    expect(() => resolvePath("/products/:id", pathParams)).toThrow(
      "Missing or empty API path parameter: id",
    );
  });

  it.each([".", ".."])("returns undefined for reserved segment %s", (id) => {
    expect(resolvePath("/products/:id", { id })).toBeUndefined();
  });
});
