export type Availability = { days: number[]; start_hour: number; end_hour: number; slot_minutes: number; utc_offset_hours: number };
export const defaultAvailability: Availability = { days: [1, 2, 3, 4, 5], start_hour: 9, end_hour: 17, slot_minutes: 30, utc_offset_hours: 0 };

/** Returns ISO start times for the next `daysAhead` days, excluding taken and past (plus 2h notice) slots. */
export function buildSlots(av: Availability, taken: Set<string>, daysAhead = 14, now = Date.now()): string[] {
  const off = av.utc_offset_hours * 3600000;
  const local = new Date(now + off);
  const out: string[] = [];
  for (let d = 0; d <= daysAhead; d++) {
    const day = new Date(Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate() + d));
    if (!av.days.includes(day.getUTCDay())) continue;
    for (let m = av.start_hour * 60; m + av.slot_minutes <= av.end_hour * 60; m += av.slot_minutes) {
      const t = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), 0, m) - off;
      const iso = new Date(t).toISOString();
      if (t > now + 2 * 3600000 && !taken.has(iso)) out.push(iso);
    }
  }
  return out;
}
