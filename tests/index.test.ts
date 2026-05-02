import { describe, expect, it } from "vitest";

import { greet } from "../src/index";

describe("greet", () => {
  it("returns a greeting for the provided name", () => {
    expect(greet({ name: "Plasticine" })).toBe("Hello, Plasticine!");
  });
});
