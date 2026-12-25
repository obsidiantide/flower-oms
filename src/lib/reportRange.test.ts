import { describe, expect, it } from "vitest";
import { resolveReportRange } from "./reportRange";

const now = new Date(2025, 5, 30, 15, 20);

describe("resolveReportRange", () => {
  it("defaults to the last 30 days ending today", () => {
    const { start, end } = resolveReportRange(undefined, undefined, now);
    expect(end).toEqual(new Date(2025, 5, 30, 23, 59, 59, 999));
    expect(start).toEqual(new Date(2025, 5, 1, 0, 0, 0, 0));
  });

  it("uses explicit bounds and covers whole days", () => {
    const { start, end } = resolveReportRange("2025-01-10T12:00:00", "2025-01-12T01:00:00", now);
    expect(start).toEqual(new Date(2025, 0, 10, 0, 0, 0, 0));
    expect(end).toEqual(new Date(2025, 0, 12, 23, 59, 59, 999));
  });

  it("derives the default start from an explicit end", () => {
    const { start, end } = resolveReportRange(undefined, "2025-03-31T12:00:00", now);
    expect(end).toEqual(new Date(2025, 2, 31, 23, 59, 59, 999));
    expect(start.getTime()).toBeLessThan(end.getTime());
    expect(start.getHours()).toBe(0);
  });

  it("ignores invalid dates", () => {
    const { start, end } = resolveReportRange("nope", "also-bad", now);
    expect(Number.isNaN(start.getTime())).toBe(false);
    expect(end).toEqual(new Date(2025, 5, 30, 23, 59, 59, 999));
  });

  it("does not mutate the provided now", () => {
    const copy = new Date(now);
    resolveReportRange(undefined, undefined, now);
    expect(now).toEqual(copy);
  });
});
