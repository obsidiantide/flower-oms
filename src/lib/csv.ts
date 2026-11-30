/**
 * Escapes a value for a CSV cell (RFC 4180): wraps in quotes when it contains
 * a comma, quote or line break, doubles inner quotes, and neutralises
 * spreadsheet formula prefixes.
 */
export function escapeCsvCell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text) && Number.isNaN(Number(text))) {
    text = `'${text}`;
  }
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function toCsv(header: string[], rows: unknown[][]): string {
  return [header, ...rows].map((row) => row.map(escapeCsvCell).join(",")).join("\n");
}
