import { NextResponse } from 'next/server';
import { getValuesByGid } from '@/lib/googleSheets';
import type { ProtestRow } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  const sheetId = process.env.GSHEET_ID!;
  const gid = Number(process.env.GID_PROTEST || 0);
  const rows = await getValuesByGid(sheetId, gid);
  const [header, ...rest] = rows;
  const norm = (s: any) => s?.toString().trim().toLowerCase();
  const col = (name: string) => header.findIndex(h => norm(h) === name);
  const iIssue = col('protest for');
  const iNTK = col('ntk');
  const iNTKS = col('ntk speech');
  const iTVK = col('tvk');
  const iTVKS = col('tvk speech');
  const iDate = col('date');

  const items: ProtestRow[] = rest.map(r => ({
    protest: (r[iIssue] || '').toString(),
    ntkUrl: r[iNTK]?.toString() || undefined,
    tvkUrl: r[iTVK]?.toString() || undefined,
    ntkSpeechMin: r[iNTKS] ? Number(r[iNTKS]) : undefined,
    tvkSpeechMin: r[iTVKS] ? Number(r[iTVKS]) : undefined,
    date: (r[iDate] || '').toString(),
  })).filter(x => x.protest);
  return NextResponse.json({ items });
}
