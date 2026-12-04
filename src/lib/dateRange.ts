const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseDay(value: string | null | undefined): Date | null {
  if (!value || !DAY_PATTERN.test(value)) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export type DeliveryDateFilter = { gte?: Date; lt?: Date };

/**
 * Builds an inclusive `deliveryDate` filter from `YYYY-MM-DD` bounds.
 * Either bound may be omitted; malformed values are ignored. The end day is
 * included in full. Returns `undefined` when no valid bound is given.
 */
export function buildDeliveryDateFilter(
  startDate: string | null | undefined,
  endDate: string | null | undefined,
): DeliveryDateFilter | undefined {
  const start = parseDay(startDate);
  const end = parseDay(endDate);
  if (!start && !end) return undefined;

  const filter: DeliveryDateFilter = {};
  if (start) filter.gte = start;
  if (end) {
    const nextDay = new Date(end);
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    filter.lt = nextDay;
  }
  return filter;
}
