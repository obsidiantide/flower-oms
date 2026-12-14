import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("formats Date objects, ISO strings and timestamps identically", () => {
    const date = new Date(2026, 4, 17, 12, 0, 0);
    const expected = date.toLocaleDateString("az-AZ");
    expect(formatDate(date)).toBe(expected);
    expect(formatDate(date.toISOString())).toBe(expected);
    expect(formatDate(date.getTime())).toBe(expected);
  });

  it("contains the year, month and day digits", () => {
    const out = formatDate(new Date(2026, 4, 17, 12, 0, 0));
    expect(out).toMatch(/2026/);
    expect(out).toMatch(/17/);
  });

  it("returns an empty string for missing or invalid values", () => {
    expect(formatDate(null)).toBe("");
    expect(formatDate(undefined)).toBe("");
    expect(formatDate("")).toBe("");
    expect(formatDate("not a date")).toBe("");
    expect(formatDate(new Date(NaN))).toBe("");
  });
});
