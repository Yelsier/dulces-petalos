import { describe, expect, it } from "vitest";

import { serializeJsonLd } from "./serialize-json-ld";

describe("serializeJsonLd", () => {
  it("prevents product content from closing the JSON-LD script tag", () => {
    const data = {
      name: '</script><script>alert("plant")</script>',
      description: "Pétalos < rosas & plantas",
    };

    const serialized = serializeJsonLd(data);

    expect(serialized).not.toContain("<");
    expect(serialized).toContain("\\u003c/script>");
    expect(JSON.parse(serialized)).toEqual(data);
  });
});
