/**
 * Makes one value safe to place in a CSV file.
 * Text that a spreadsheet would treat as a formula (starting with =, +, -, @, tab
 * or carriage return) is prefixed with an apostrophe so it is shown as plain text.
 * Real numbers are left alone. The result is always quoted.
 */
export function csvSafeCell(value: unknown): string {
  if (value === null || value === undefined) return '""';
  if (typeof value === "number" && Number.isFinite(value)) return `"${value}"`;
  let s = String(value);
  const isPlainNumber = /^[+-]?\d+(\.\d+)?$/.test(s.trim());
  if (!isPlainNumber && /^[\s]*[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}
