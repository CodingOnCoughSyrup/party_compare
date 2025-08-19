export function parseDMY(dmy: string): Date {
  // Expect DD/MM/YYYY
  const [d, m, y] = dmy.split(/[\/-]/).map(Number);
  if (!d || !m || !y) return new Date(NaN);
  return new Date(y, m - 1, d);
}
export function fmtDMY(date: Date): string {
  const dd = String(date.getDate()).padStart(2,'0');
  const mm = String(date.getMonth()+1).padStart(2,'0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function inRange(date: Date, from?: Date|null, to?: Date|null): boolean {
  if (from && date < from) return false;
  if (to && date > to) return false;
  return true;
}

export function quickRangeToFromTo(q: string): {from?: Date|null, to?: Date|null} {
  const now = new Date();
  let from: Date | null = null;
  let to: Date | null = now;
  switch (q) {
    case 'month':
      from = new Date(now); from.setMonth(now.getMonth()-1); break;
    case '3months':
      from = new Date(now); from.setMonth(now.getMonth()-3); break;
    case '6months':
      from = new Date(now); from.setMonth(now.getMonth()-6); break;
    case 'year':
      from = new Date(now); from.setFullYear(now.getFullYear()-1); break;
    default:
      from = null; to = null; // lifetime
  }
  // Normalize time to 00:00 - 23:59
  if (from) from.setHours(0,0,0,0);
  if (to) to.setHours(23,59,59,999);
  return {from, to};
}
