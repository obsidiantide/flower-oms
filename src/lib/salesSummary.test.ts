import { describe, expect, it } from "vitest";
import { summarizeSales } from "./salesSummary";

const d = (s: string) => new Date(`${s}T10:00:00Z`);

describe("summarizeSales", () => {
  it("returns zeros for no orders", () => {
    expect(summarizeSales([])).toEqual({
      totalOrders: 0,
      pickupCount: 0,
      deliveryCount: 0,
      totalAmount: 0,
      daily: [],
    });
  });

  it("counts order types and totals amounts", () => {
    const s = summarizeSales([
      { orderType: "PICKUP", amount: 10, deliveryDate: d("2025-01-02") },
      { orderType: "DELIVERY", amount: "5.5", deliveryDate: d("2025-01-02") },
      { orderType: "DELIVERY", amount: 4.5, deliveryDate: d("2025-01-01") },
    ]);
    expect(s.totalOrders).toBe(3);
    expect(s.pickupCount).toBe(1);
    expect(s.deliveryCount).toBe(2);
    expect(s.totalAmount).toBe(20);
  });

  it("groups by delivery day sorted ascending", () => {
    const s = summarizeSales([
      { orderType: "PICKUP", amount: 10, deliveryDate: d("2025-01-03") },
      { orderType: "PICKUP", amount: 1, deliveryDate: d("2025-01-01") },
      { orderType: "PICKUP", amount: 2, deliveryDate: d("2025-01-03") },
    ]);
    expect(s.daily).toEqual([
      { date: "2025-01-01", count: 1, amount: 1 },
      { date: "2025-01-03", count: 2, amount: 12 },
    ]);
  });

  it("treats missing and invalid amounts as zero", () => {
    const s = summarizeSales([
      { orderType: "PICKUP", deliveryDate: d("2025-01-01") },
      { orderType: "PICKUP", amount: null, deliveryDate: d("2025-01-01") },
      { orderType: "PICKUP", amount: "abc", deliveryDate: d("2025-01-01") },
      { orderType: "PICKUP", amount: 3, deliveryDate: d("2025-01-01") },
    ]);
    expect(s.totalAmount).toBe(3);
    expect(s.daily[0].count).toBe(4);
  });
});
