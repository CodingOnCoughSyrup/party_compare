import { NextResponse } from 'next/server';
import { getValuesByGid } from '@/lib/googleSheets';
import type { ConferenceRow } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const sheetId = process.env.GSHEET_ID!;
  const gid = Number(process.env.GID_CONFERENCE || 0);
  const rows = await getValuesByGid(sheetId, gid);
  const [header, ...rest] = rows;
  const norm = (s: any) => s?.toString().trim().toLowerCase();
  const col = (name: string) => header.findIndex(h => norm(h) === name);
  const iTopic = col('topic');
  const iDate = col('date');
  const iParty = col('party');
  const iDur = col('duration');
  const iYT = col('youtube');

  const items: ConferenceRow[] = rest.map(r => ({
    topic: (r[iTopic] || '').toString(),
    date: (r[iDate] || '').toString(),
    party: (r[iParty] || '').toString().toUpperCase() === 'NTK' ? 'NTK' : 'TVK',
    durationMin: r[iDur] ? Number(r[iDur]) : 0,
    youtube: r[iYT]?.toString() || undefined,
  })).filter(x => x.party === 'NTK' || x.party === 'TVK');
  return NextResponse.json({ items });
}
