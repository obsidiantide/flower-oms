const DAY_MS = 24 * 3600 * 1000;

function parseDate(value: string | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * Resolves the date range of an admin report from `start`/`end` query params.
 * `end` defaults to `now` and `start` to 29 days before `end`; invalid dates
 * fall back to the defaults. The range covers whole local days: `start` is
 * moved to 00:00:00.000 and `end` to 23:59:59.999.
 */
export function resolveReportRange(
  startParam?: string,
  endParam?: string,
  now: Date = new Date(),
): { start: Date; end: Date } {
  const end = parseDate(endParam) ?? new Date(now);
  const start = parseDate(startParam) ?? new Date(end.getTime() - 29 * DAY_MS);
  start.setHours(0, 0, 0, 0);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}
