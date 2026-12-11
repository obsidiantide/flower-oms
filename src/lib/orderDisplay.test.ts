import { describe, expect, it } from "vitest";
import { ORDER_STATUSES } from "./orderFilters";
import { formatAmount, formatStatus, statusVariant } from "./orderDisplay";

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

describe("formatAmount", () => {
  it("formats numbers and numeric strings with two decimals and the manat sign", () => {
    expect(formatAmount(12.5)).toBe("12.50 ₼");
    expect(formatAmount("7")).toBe("7.00 ₼");
    expect(formatAmount(0)).toBe("0.00 ₼");
  });

  it("converts objects with a numeric string form (Decimal-like)", () => {
    expect(formatAmount({ toString: () => "19.999" })).toBe("20.00 ₼");
  });

  it("falls back to zero for non-numeric input", () => {
    expect(formatAmount(undefined)).toBe("0.00 ₼");
    expect(formatAmount("abc")).toBe("0.00 ₼");
    expect(formatAmount(NaN)).toBe("0.00 ₼");
  });
});
