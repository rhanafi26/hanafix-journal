export const MAX_NOTE_LENGTH = 500;
export const MIN_PNL = -100000;
export const MAX_PNL = 100000;

export function isValidDateStr(s: unknown): s is string {
  return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
}

export function isValidPnl(n: unknown): n is number {
  return typeof n === 'number' && Number.isFinite(n) && n >= MIN_PNL && n <= MAX_PNL;
}

export function normalizeNote(n: unknown): string {
  if (typeof n !== 'string') return '';
  return n.slice(0, MAX_NOTE_LENGTH);
}