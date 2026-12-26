// Invoice maths. Everything is in integer paise to avoid floating-point errors.

export const toPaise = (n) => Math.round((Number(n) || 0) * 100);

export const lineAmount = (item) => Math.round((Number(item.qty) || 0) * toPaise(item.rate));

// gstRate is a percentage; interState picks IGST instead of the CGST + SGST split.
export function computeTotals(items, gstRate, interState) {
  const sub = items.reduce((sum, item) => sum + lineAmount(item), 0);
  let lines = [];
  if (gstRate > 0 && interState) {
    lines = [[`IGST @ ${gstRate}%`, Math.round((sub * gstRate) / 100)]];
  } else if (gstRate > 0) {
    const half = Math.round((sub * gstRate) / 200);
    lines = [[`CGST @ ${gstRate / 2}%`, half], [`SGST @ ${gstRate / 2}%`, half]];
  }
  const raw = sub + lines.reduce((sum, [, value]) => sum + value, 0);
  const grand = Math.round(raw / 100) * 100; // round to nearest rupee
  return { sub, lines, round: grand - raw, grand };
}

// YYYY-MM-DD in the visitor's own time zone. toISOString() would give the UTC
// date, which is still yesterday in India until 5:30 AM.
export function localDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
