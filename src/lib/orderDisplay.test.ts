import { describe, expect, it } from "vitest";
import { ORDER_STATUSES } from "./orderFilters";
import { formatStatus, statusVariant } from "./orderDisplay";

describe("formatStatus", () => {
  it("returns a non-empty label for every known status", () => {
    for (const status of ORDER_STATUSES) {
      const label = formatStatus(status);
      expect(label).not.toBe("");
      expect(label).not.toBe(status);
    }
  });

  it("falls back to the raw value for unknown statuses", () => {
    expect(formatStatus("CANCELLED")).toBe("CANCELLED");
  });
});

describe("statusVariant", () => {
  it("maps each known status to its lowercase variant", () => {
    for (const status of ORDER_STATUSES) {
      expect(statusVariant(status)).toBe(status.toLowerCase());
    }
  });

  it("uses the neutral variant for unknown statuses", () => {
    expect(statusVariant("SOMETHING_ELSE")).toBe("neutral");
  });
});
