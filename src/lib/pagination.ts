export const DEFAULT_LIMIT = 50;
export const MAX_LIMIT = 100;

function parsePositiveInt(value: string | null | undefined): number | null {
  if (!value || !/^\d+$/.test(value)) return null;
  const n = Number(value);
  return Number.isSafeInteger(n) && n >= 1 ? n : null;
}

/**
 * Parses `page` and `limit` query parameters. Invalid or missing values fall
 * back to page 1 and `defaultLimit`; `limit` is capped at `maxLimit` so a
 * client cannot request an unbounded result set.
 */
export function parsePagination(
  params: { get(name: string): string | null },
  defaultLimit: number = DEFAULT_LIMIT,
  maxLimit: number = MAX_LIMIT,
): { page: number; limit: number; skip: number } {
  const page = parsePositiveInt(params.get("page")) ?? 1;
  const limit = Math.min(parsePositiveInt(params.get("limit")) ?? defaultLimit, maxLimit);
  return { page, limit, skip: (page - 1) * limit };
}
