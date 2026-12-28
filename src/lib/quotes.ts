export const QUOTES: string[] = [
  "The market doesn't care about your feelings. Cut the loss, or it will cut you.",
  "If you can't follow your own rules, you don't deserve to win. Discipline is the edge.",
  "The stock market is a device for transferring money from the impatient to the patient.",
  "Risk comes from not knowing what you're doing. Know your setup, or don't take the trade.",
  "One bad trade is a lesson. Two bad trades is a habit. Three is a career ending. Stop.",
];

/**
 * Deterministic quote of the day based on WIB date.
 * Cycles through QUOTES every 5 days.
 */
export function getQuoteOfDayWIB(): string {
  const now = new Date(Date.now() + 7 * 60 * 60 * 1000); // WIB
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const d = now.getUTCDate();
  const dayIndex = Math.floor(Date.UTC(y, m, d) / (24 * 60 * 60 * 1000));
  return QUOTES[dayIndex % QUOTES.length];
}