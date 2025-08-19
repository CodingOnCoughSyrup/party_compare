const palette = [
  '#22c55e', // green
  '#3b82f6', // blue
  '#f97316', // orange
  '#eab308', // amber
  '#a855f7', // purple
  '#06b6d4', // cyan
  '#ef4444', // red
  '#84cc16', // lime
  '#f59e0b', // yellow
  '#10b981', // emerald
];

export function distinct(n: number, avoid: string[] = []): string[] {
  const out: string[] = [];
  for (let c of palette) {
    if (!avoid.includes(c)) out.push(c);
    if (out.length === n) break;
  }
  // If still not enough, cycle with slight modifications
  while (out.length < n) out.push(palette[out.length % palette.length]);
  return out;
}
