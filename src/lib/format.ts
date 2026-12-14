const inrFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** ₹2,400 */
export function inr(amount: number): string {
  return inrFormat.format(amount);
}

/** "2026-12-14" -> "14 Dec 2026". Fixed time zone, so server and browser agree. */
export function formatDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? iso : dateFormat.format(d);
}

/** Readable date for messages, from an <input type="date"> value. */
export function formatInputDate(value: string): string {
  return value ? formatDate(value) : "";
}
