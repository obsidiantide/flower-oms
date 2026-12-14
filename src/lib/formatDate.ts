export type DateInput = Date | string | number | null | undefined;

const LOCALE = "az-AZ";

function toDate(value: DateInput): Date | null {
  if (value === null || value === undefined || value === "") return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Short date in the Azerbaijani locale; empty string for missing or invalid input. */
export function formatDate(value: DateInput): string {
  const date = toDate(value);
  return date ? date.toLocaleDateString(LOCALE) : "";
}
