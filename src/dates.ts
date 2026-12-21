/** Parses a YYYY-MM-DD due date. (Known bug, issue #7: parsed as UTC midnight.) */
export function parseDue(value: string): Date {
  return new Date(value);
}

export function daysUntil(due: Date, now: Date): number {
  const ms = due.getTime() - now.getTime();
  return Math.ceil(ms / 86_400_000);
}

export function relativeLabel(days: number): string {
  return days < 0 ? "overdue" : days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`;
}

export function formatDue(due: Date, style: "iso" | "short"): string {
  if (style === "iso") return due.toISOString().slice(0, 10);
  return due.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
