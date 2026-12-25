export type SalesOrder = {
  orderType: string;
  amount?: unknown;
  deliveryDate: Date;
};

export type DailySales = { date: string; count: number; amount: number };

export type SalesSummary = {
  totalOrders: number;
  pickupCount: number;
  deliveryCount: number;
  totalAmount: number;
  daily: DailySales[];
};

function toAmount(value: unknown): number {
  const n = Number(value ?? 0);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Aggregates orders into totals and a per-day breakdown (by delivery date,
 * UTC), sorted by date ascending. Missing or non-numeric amounts count as 0.
 */
export function summarizeSales(orders: SalesOrder[]): SalesSummary {
  const byDate = new Map<string, { count: number; amount: number }>();
  let totalAmount = 0;
  let pickupCount = 0;
  let deliveryCount = 0;

  for (const o of orders) {
    const amount = toAmount(o.amount);
    totalAmount += amount;
    if (o.orderType === "PICKUP") pickupCount += 1;
    else if (o.orderType === "DELIVERY") deliveryCount += 1;

    const key = o.deliveryDate.toISOString().slice(0, 10);
    const entry = byDate.get(key) || { count: 0, amount: 0 };
    entry.count += 1;
    entry.amount += amount;
    byDate.set(key, entry);
  }

  const daily = Array.from(byDate.entries())
    .map(([date, v]) => ({ date, ...v }))
    .sort((a, b) => (a.date < b.date ? -1 : 1));

  return { totalOrders: orders.length, pickupCount, deliveryCount, totalAmount, daily };
}
