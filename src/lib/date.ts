import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  addMonths,
  subMonths,
} from 'date-fns';

// WIB = UTC+7, no DST.
const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;

/** Return "today" in WIB as YYYY-MM-DD */
export function todayWIB(): string {
  const now = new Date(Date.now() + WIB_OFFSET_MS);
  return now.toISOString().slice(0, 10);
}

/** Convert a YYYY-MM-DD string to a Date anchored at WIB midnight (UTC 17:00 prev day) */
export function wibDateToUtc(dateStr: string): Date {
  return new Date(`${dateStr}T00:00:00+07:00`);
}

/**
 * Build calendar grid for a given month (YYYY-MM).
 * Returns array of cells: { date: "YYYY-MM-DD" | null, day: number | null }
 * Weeks start on Monday (Senin).
 */
export function buildMonthGrid(monthStr: string): { date: string | null; day: number | null }[] {
  const [year, month] = monthStr.split('-').map(Number);
  const first = startOfMonth(new Date(Date.UTC(year, month - 1, 1)));
  const last = endOfMonth(first);

  const days = eachDayOfInterval({ start: first, end: last });

  // getDay(): 0=Sun, 1=Mon ... 6=Sat
  // We want Monday first: Mon=0, Tue=1, ..., Sun=6
  const firstDow = (getDay(first) + 6) % 7;

  const cells: { date: string | null; day: number | null }[] = [];
  for (let i = 0; i < firstDow; i++) cells.push({ date: null, day: null });
  for (const d of days) {
    cells.push({
      date: format(d, 'yyyy-MM-dd'),
      day: d.getUTCDate(),
    });
  }
  // pad to 42 cells (6 rows x 7)
  while (cells.length % 7 !== 0) cells.push({ date: null, day: null });

  return cells;
}

export function prevMonth(monthStr: string): string {
  const [year, month] = monthStr.split('-').map(Number);
  const d = subMonths(new Date(Date.UTC(year, month - 1, 1)), 1);
  return format(d, 'yyyy-MM');
}

export function nextMonth(monthStr: string): string {
  const [year, month] = monthStr.split('-').map(Number);
  const d = addMonths(new Date(Date.UTC(year, month - 1, 1)), 1);
  return format(d, 'yyyy-MM');
}

export function currentMonthWIB(): string {
  return todayWIB().slice(0, 7);
}

export function formatMonthLabel(monthStr: string): string {
  const [year, month] = monthStr.split('-').map(Number);
  const d = new Date(Date.UTC(year, month - 1, 1));
  return d.toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}