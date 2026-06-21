import { describe, it, expect } from "vitest";
import { clsx } from "./clsx";

describe("clsx", () => {
  it("joins truthy class names with a space", () => {
    expect(clsx("a", "b", "c")).toBe("a b c");
  });

  it("drops falsy values", () => {
    expect(clsx("a", false, null, undefined, "b")).toBe("a b");
  });

  it("supports conditional classes", () => {
    const active = true;
    expect(clsx("base", active && "on", !active && "off")).toBe("base on");
  });

  it("returns an empty string when nothing is truthy", () => {
    expect(clsx(false, null, undefined)).toBe("");
  });
});
