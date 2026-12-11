export function formatStatus(status: string): string {
  switch (status) {
    case "NEW":
      return "Yeni";
    case "IN_PROGRESS":
      return "Hazırlanır";
    case "READY":
      return "Hazır";
    case "PICKUP":
      return "Mağazadan götürmə";
    case "OUT_FOR_DELIVERY":
      return "Çatdırılmaya verildi";
    case "COMPLETED":
      return "Tamamlandı";
    default:
      return status;
  }
}

export type BadgeVariant =
  | "neutral"
  | "new"
  | "in_progress"
  | "ready"
  | "pickup"
  | "out_for_delivery"
  | "completed"
  | "success"
  | "warning"
  | "danger";

export function statusVariant(status: string): BadgeVariant {
  switch (status) {
    case "NEW":
      return "new";
    case "IN_PROGRESS":
      return "in_progress";
    case "READY":
      return "ready";
    case "PICKUP":
      return "pickup";
    case "OUT_FOR_DELIVERY":
      return "out_for_delivery";
    case "COMPLETED":
      return "completed";
    default:
      return "neutral";
  }
}

/** Formats a monetary amount (number, numeric string or Prisma Decimal) as "12.50 ₼". */
export function formatAmount(value: unknown): string {
  const n = Number(value);
  return `${(Number.isFinite(n) ? n : 0).toFixed(2)} ₼`;
}
