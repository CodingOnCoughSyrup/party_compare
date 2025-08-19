import { NextResponse } from 'next/server';
import { getValuesByGid } from '@/lib/googleSheets';
import type { PressRow } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const sheetId = process.env.GSHEET_ID!;
  const gid = Number(process.env.GID_PRESS || 0);
  const rows = await getValuesByGid(sheetId, gid);

  const [header, ...rest] = rows;
  const norm = (s: any) => s?.toString().trim().toLowerCase();
  const col = (name: string) => header.findIndex((h) => norm(h) === name);

  const iDate = col('date');
  const iParty = col('party');
  const iDur = col('duration');
  const iYT = col('youtube');

  const items: PressRow[] = [];
  for (const r of rest) {
    const partyRaw = (r[iParty] || '').toString().toUpperCase();
    const party = partyRaw === 'NTK' ? ('NTK' as const) : partyRaw === 'TVK' ? ('TVK' as const) : undefined;
    if (!party) continue; // ignore blanks/invalid

    const date = (r[iDate] || '').toString();
    const durationMin = r[iDur] ? Number(r[iDur]) : 0;
    const youtube = r[iYT]?.toString() || undefined;

    items.push({ date, party, durationMin, youtube });
  }

  return NextResponse.json({ items });
}
