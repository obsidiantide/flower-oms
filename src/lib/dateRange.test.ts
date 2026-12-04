import { describe, expect, it } from "vitest";
import { buildDeliveryDateFilter } from "./dateRange";

describe("buildDeliveryDateFilter", () => {
  it("returns undefined without bounds", () => {
    expect(buildDeliveryDateFilter(null, null)).toBeUndefined();
    expect(buildDeliveryDateFilter(undefined, "")).toBeUndefined();
  });

  it("includes the whole end day", () => {
    const filter = buildDeliveryDateFilter("2026-03-01", "2026-03-31");
    expect(filter?.gte?.toISOString()).toBe("2026-03-01T00:00:00.000Z");
    expect(filter?.lt?.toISOString()).toBe("2026-04-01T00:00:00.000Z");
  });

  it("supports a single bound", () => {
    expect(buildDeliveryDateFilter("2026-03-01", null)).toEqual({
      gte: new Date("2026-03-01"),
    });
    expect(buildDeliveryDateFilter(null, "2026-03-01")).toEqual({
      lt: new Date("2026-03-02"),
    });
  });

  it("ignores malformed or impossible dates", () => {
    expect(buildDeliveryDateFilter("yesterday", "2026-13-45")).toBeUndefined();
    expect(buildDeliveryDateFilter("2026-02-30x", "2026-03-05")).toEqual({
      lt: new Date("2026-03-06"),
    });
  });
});
